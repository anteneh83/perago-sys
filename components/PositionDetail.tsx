"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { useGetPositionsQuery, useDeletePositionMutation } from "@/features/positions/positionApi";
import { selectPosition } from "@/features/positions/positionSlice";
import { Box, Title, Text, Button, Group, Badge, Stack, Modal } from "@mantine/core";
import { useDisclosure } from '@mantine/hooks';
import { IconEdit, IconTrash, IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import { PositionForm } from "./PositionForm";

export function PositionDetail() {
    const dispatch = useDispatch();
    const selectedPositionId = useSelector((state: RootState) => state.position.selectedPositionId);
    const { position, isLoading } = useGetPositionsQuery(undefined, {
        selectFromResult: ({ data, isLoading }) => ({
            position: data?.find(p => p.id === selectedPositionId) || null,
            isLoading
        })
    });

    const [deletePosition, { isLoading: isDeleting }] = useDeletePositionMutation();
    const [formMode, setFormMode] = useState<"view" | "edit" | "addChild" | "create">("view");
    const [opened, { open, close }] = useDisclosure(false);

    if (!selectedPositionId && formMode !== "create") {
        return (
            <Box className="h-full flex flex-col items-center justify-center text-center p-8">
                <Box className="p-4 rounded-full bg-blue-50 mb-4 text-blue-500">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"></path><circle cx="5" cy="19" r="1"></circle></svg>
                </Box>
                <Title order={3} className="text-gray-700">No Position Selected</Title>
                <Text c="dimmed" mt="xs" mb="lg">Select a position from the hierarchy tree to view details or create a new one.</Text>
                <Button
                    size="md"
                    variant="light"
                    color="blue"
                    leftSection={<IconPlus size={18} />}
                    onClick={() => setFormMode("create")}
                >
                    Create Root Position
                </Button>
            </Box>
        );
    }

    if (formMode === "create") {
        return (
            <Box className="animate-in fade-in slide-in-from-bottom flex-1" style={{ animationDuration: '300ms' }}>
                <Title order={3} className="text-gray-800 mb-6">Create New Position</Title>
                <PositionForm mode="create" onSuccess={() => setFormMode("view")} onCancel={() => setFormMode("view")} />
            </Box>
        );
    }

    if (isLoading || !position) return null;

    const handleDelete = async () => {
        await deletePosition(position.id).unwrap();
        dispatch(selectPosition(null));
        close();
    };

    return (
        <Box className="animate-in fade-in slide-in-from-bottom flex-1" style={{ animationDuration: '300ms' }}>

            <Modal opened={opened} onClose={close} title="Confirm Deletion" centered>
                <Text size="sm" mb="lg">
                    Are you sure you want to delete <strong>{position.name}</strong>? Any direct children will become root positions. This action cannot be undone.
                </Text>
                <Group justify="flex-end">
                    <Button variant="default" onClick={close}>Cancel</Button>
                    <Button color="red" loading={isDeleting} onClick={handleDelete}>Delete</Button>
                </Group>
            </Modal>

            <Group justify="space-between" align="flex-start" mb="lg">
                <div>
                    <Group gap="sm" align="center">
                        <Title order={2} className="text-gray-800">{position.name}</Title>
                        <Badge size="lg" variant="light" color={position.status === 'inactive' ? 'gray' : 'blue'}>
                            {position.status?.toUpperCase() || 'ACTIVE'}
                        </Badge>
                    </Group>
                    <Text c="dimmed" mt="xs">Position ID: #{position.id}</Text>
                </div>

                <Group gap="sm">
                    <Button
                        variant="light"
                        color="blue"
                        leftSection={<IconPlus size={16} />}
                        onClick={() => setFormMode("addChild")}
                    >
                        Sub-role
                    </Button>
                    <Button
                        variant="default"
                        leftSection={<IconEdit size={16} />}
                        onClick={() => setFormMode("edit")}
                    >
                        Edit
                    </Button>
                    <Button
                        variant="light"
                        color="red"
                        leftSection={<IconTrash size={16} />}
                        onClick={open}
                    >
                        Delete
                    </Button>
                </Group>
            </Group>

            {(formMode === "edit" || formMode === "addChild") ? (
                <Box className="mt-8">
                    <Title order={4} className="text-gray-700 font-medium mb-4">
                        {formMode === "edit" ? "Edit Position Details" : "Add Child Position"}
                    </Title>
                    <PositionForm
                        initialData={position}
                        mode={formMode}
                        onSuccess={() => setFormMode("view")}
                        onCancel={() => setFormMode("view")}
                    />
                </Box>
            ) : (
                <Stack gap="xl" mt="xl" className="bg-white/40 p-6 rounded-2xl border border-white">
                    <Box>
                        <Text fw={600} size="sm" c="dimmed" className="uppercase tracking-wider">Responsibilities & Description</Text>
                        <Text mt="xs" className="text-gray-800 leading-relaxed">
                            {position.description || "No description allocated for this role."}
                        </Text>
                    </Box>
                </Stack>
            )}

        </Box>
    );
}
