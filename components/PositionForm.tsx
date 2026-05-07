"use client";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Position } from "@/types/position";
import { TextInput, Textarea, Select, Button, Group, Stack } from "@mantine/core";
import { IconCheck, IconX } from "@tabler/icons-react";
import { useEffect, useMemo } from "react";
import { useGetPositionsQuery, useAddPositionMutation, useUpdatePositionMutation } from "@/features/positions/positionApi";

const schema = yup.object({
    name: yup.string().required("Name is required").min(2, "Name should have at least 2 letters"),
    description: yup.string().optional(),
    parentId: yup.string().nullable().optional(),
}).required();

type FormData = {
    name: string;
    description?: string;
    parentId?: string | null;
};

export function PositionForm({
    initialData,
    onSuccess,
    onCancel,
    mode
}: {
    initialData?: Position | null,
    onSuccess?: () => void,
    onCancel?: () => void,
    mode: "create" | "edit" | "addChild"
}) {
    const { data: positions } = useGetPositionsQuery();
    const [addPosition, { isLoading: isAdding }] = useAddPositionMutation();
    const [updatePosition, { isLoading: isUpdating }] = useUpdatePositionMutation();

    // Connects validation to form
    const {
        register,
        handleSubmit,
        setValue,
        control,
        formState: { errors },
        reset
    } = useForm<FormData>({
        resolver: yupResolver(schema) as any,
        defaultValues: {
            name: "",
            description: "",
            parentId: null,
        }
    });

    useEffect(() => {
        if (mode === "edit" && initialData) {
            reset({
                name: initialData.name,
                description: "",
                parentId: initialData.parentId || null
            });
        } else if (mode === "addChild" && initialData) {
            reset({
                name: "",
                description: "",
                parentId: initialData.id,
            })
        } else {
            reset({ name: "", description: "", parentId: null });
        }
    }, [initialData, mode, reset]);

    const parentOptions = useMemo(() => {
        if (!positions) return [];
        return positions
            // Can't choose self as parent
            .filter(p => mode === "edit" ? p.id !== initialData?.id : true)
            .map(p => ({ value: p.id, label: p.name }));
    }, [positions, initialData, mode]);

    const onSubmit = async (data: FormData) => {
        try {
            if (mode === "edit" && initialData) {
                await updatePosition({
                    ...initialData,
                    name: data.name,
                    description: data.description,
                    parentId: data.parentId || null
                }).unwrap();
            } else {
                await addPosition({
                    name: data.name,
                    description: data.description,
                    parentId: data.parentId || null,
                    status: "active"
                }).unwrap();
            }
            onSuccess?.();
            // Only reset if create mode
            if (mode !== "edit") reset();
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 p-4 rounded-xl border border-blue-50 bg-white/60">
            <Stack gap="md">
                <TextInput
                    label="Position Name"
                    placeholder="e.g. Senior Frontend Engineer"
                    {...register("name")}
                    error={errors.name?.message}
                    withAsterisk
                />

                <Controller
                    name="parentId"
                    control={control}
                    render={({ field }) => (
                        <Select
                            label="Parent Position"
                            placeholder={parentOptions.length === 0 ? "No positions available" : "Select parent..."}
                            data={[{ value: "", label: "No Parent (Root)" }, ...parentOptions]}
                            value={field.value || ""}
                            onChange={(val) => field.onChange(val === "" ? null : val)}
                            error={errors.parentId?.message}
                        />
                    )}
                />

                <Textarea
                    label="Description"
                    placeholder="Detailed roles and responsibilities"
                    {...register("description")}
                    error={errors.description?.message}
                />

                <Group justify="flex-end" mt="md">
                    {onCancel && (
                        <Button variant="subtle" color="gray" onClick={onCancel}>
                            Cancel
                        </Button>
                    )}
                    <Button
                        type="submit"
                        color="blue"
                        loading={isAdding || isUpdating}
                    >
                        {mode === "edit" ? "Update Position" : "Save Position"}
                    </Button>
                </Group>
            </Stack>
        </form>
    );
}
