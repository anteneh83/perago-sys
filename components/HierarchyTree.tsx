"use client";

import { useGetPositionsQuery, useUpdatePositionMutation } from "@/features/positions/positionApi";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { selectPosition } from "@/features/positions/positionSlice";
import { Position } from "@/types/position";
import { useMemo, useState } from "react";
import { Box, Collapse, Text, Group, ActionIcon, Loader, Center, Stack } from "@mantine/core";
import { IconChevronRight, IconChevronDown, IconUser, IconGripVertical } from "@tabler/icons-react";
import clsx from "clsx";
import { cloneDeep } from "lodash";
import { DndContext, useDraggable, useDroppable, DragEndEvent, closestCenter } from "@dnd-kit/core";

export function HierarchyTree() {
    const { data: positions, isLoading, error } = useGetPositionsQuery();
    const [updatePosition] = useUpdatePositionMutation();

    const treeRoots = useMemo(() => {
        if (!positions) return [];
        const posCopy = cloneDeep(positions);
        const posMap = new Map<string, Position>();
        posCopy.forEach(p => posMap.set(p.id, { ...p, children: [] }));
        const roots: Position[] = [];
        positions.forEach(p => {
            if (p.parentId && posMap.has(p.parentId)) {
                posMap.get(p.parentId)!.children!.push(posMap.get(p.id)!);
            } else {
                roots.push(posMap.get(p.id)!);
            }
        });
        return roots;
    }, [positions]);

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over || !positions) return;
        if (active.id === over.id) return;

        const dragNode = active.data.current?.position as Position;

        // Handle dropping onto the root zone
        if (over.id === "root-zone") {
            if (dragNode.parentId === null) return; // Already a root
            try {
                await updatePosition({
                    ...dragNode,
                    parentId: null
                }).unwrap();
            } catch (e) {
                console.error(e);
            }
            return;
        }

        const dropNode = over.data.current?.position as Position;

        if (!dragNode || !dropNode) return;

        // Prevent dragging a node into its own descendant to avoid cyclic dependencies
        let isDescendant = false;
        let curr = dropNode.parentId;
        while (curr) {
            if (curr === dragNode.id) {
                isDescendant = true;
                break;
            }
            const parent = positions.find(p => p.id === curr);
            curr = parent?.parentId;
        }

        if (isDescendant) {
            console.warn("Cannot move a parent into its own child!");
            return;
        }

        try {
            await updatePosition({
                ...dragNode,
                parentId: dropNode.id
            }).unwrap();
        } catch (e) {
            console.error(e);
        }
    };

    if (isLoading) {
        return (
            <Center p="xl">
                <Loader type="dots" color="blue" />
            </Center>
        );
    }

    if (error || !positions) {
        return <Text c="red" size="sm">Failed to load hierarchy</Text>;
    }

    if (treeRoots.length === 0) {
        return <Text className="italic text-gray-500 p-4">No positions found. Create one!</Text>;
    }

    return (
        <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCenter}>
            <Box className="w-full flex flex-col h-full">
                <Stack gap="xs" className="flex-1 min-h-[50px]">
                    {treeRoots.map(root => (
                        <TreeNode key={root.id} position={root} level={0} />
                    ))}
                </Stack>
                <RootDropZone />
            </Box>
        </DndContext>
    );
}

function RootDropZone() {
    const { setNodeRef, isOver } = useDroppable({
        id: "root-zone",
    });

    return (
        <Box
            ref={setNodeRef}
            className={clsx(
                "mt-6 mb-2 p-4 border-2 border-dashed rounded-lg text-center transition-colors duration-200",
                isOver ? "border-blue-400 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-400 hover:border-slate-300"
            )}
        >
            <Text size="sm" fw={isOver ? 600 : 400}>Drop here to make root position</Text>
        </Box>
    );
}

function TreeNode({ position, level }: { position: Position, level: number }) {
    const dispatch = useDispatch();
    const selectedPositionId = useSelector((state: RootState) => state.position.selectedPositionId);
    const isSelected = selectedPositionId === position.id;
    const hasChildren = !!position.children && position.children.length > 0;

    const [opened, setOpened] = useState(level === 0 || isSelected);

    const { attributes, listeners, setNodeRef: setDraggableRef, isDragging } = useDraggable({
        id: position.id,
        data: { position }
    });

    const { setNodeRef: setDroppableRef, isOver } = useDroppable({
        id: position.id,
        data: { position }
    });

    return (
        <Box>
            <Group
                ref={setDroppableRef}
                gap="xs"
                className={clsx(
                    "p-2 rounded-lg cursor-pointer transition-all duration-200 ease-in-out border border-transparent flex-nowrap",
                    isSelected
                        ? "bg-blue-100/80 border-blue-200 shadow-sm"
                        : "hover:bg-slate-50 hover:border-slate-200",
                    isOver && !isDragging && "bg-blue-50 border-blue-400 border-dashed",
                    isDragging && "opacity-50"
                )}
                style={{ paddingLeft: `${Math.max(level * 24, 8)}px` }}
                onClick={() => dispatch(selectPosition(position.id))}
            >
                {/* Drag Handle */}
                <ActionIcon
                    variant="subtle"
                    size="sm"
                    color="gray"
                    ref={setDraggableRef}
                    {...listeners}
                    {...attributes}
                    style={{ cursor: "grab" }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <IconGripVertical size={14} />
                </ActionIcon>

                <Group gap="xs" className="flex-1 min-w-0" wrap="nowrap">
                    {hasChildren ? (
                        <ActionIcon
                            variant="subtle"
                            size="sm"
                            color="gray"
                            onClick={(e) => {
                                e.stopPropagation();
                                setOpened(o => !o);
                            }}
                        >
                            {opened ? <IconChevronDown size={14} /> : <IconChevronRight size={14} />}
                        </ActionIcon>
                    ) : (
                        <Box w={28} /> // placeholder to align sibling items
                    )}
                    <IconUser size={16} className={isSelected ? "text-blue-600 flex-shrink-0" : "text-gray-400 flex-shrink-0"} />
                    <Text
                        size="sm"
                        fw={isSelected ? 600 : 400}
                        className={clsx("truncate", isSelected ? "text-blue-800" : "text-gray-700")}
                    >
                        {position.name}
                    </Text>
                </Group>
            </Group>

            {hasChildren && (
                <Collapse in={opened}>
                    <Stack gap="xs" mt="xs">
                        {position.children!.map((child) => (
                            <TreeNode key={child.id} position={child} level={level + 1} />
                        ))}
                    </Stack>
                </Collapse>
            )}
        </Box>
    );
}
