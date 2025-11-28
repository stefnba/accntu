'use client';

import { useUpsertForm } from '@/components/form';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useLabelEndpoints } from '@/features/label/api';
import { IconPicker } from '@/features/label/components/icon-picker';
import { LabelBadge } from '@/features/label/components/label-badge';
import { DEFAULT_LABEL_COLOR, labelColors } from '@/features/label/config';
import { useLabelUpsertModal } from '@/features/label/hooks';
import { labelSchemas, TLabel } from '@/features/label/schemas';
import { useEffect, useState } from 'react';

interface LabelFormProps {
    labelId?: string | null;
    parentId?: string | null;
}

export const LabelForm = ({ labelId, parentId }: LabelFormProps) => {
    const isEditMode = Boolean(labelId);

    const { closeModal } = useLabelUpsertModal();

    const { data: availableParents } = useLabelEndpoints.getAll({});
    const { data: labelData } = useLabelEndpoints.getById(
        {
            param: { id: labelId || '' },
        },
        { enabled: isEditMode }
    );

    const createMutation = useLabelEndpoints.create();
    const updateMutation = useLabelEndpoints.update();

    const [selectedColor, setSelectedColor] = useState('#6B7280');
    const [selectedIcon, setSelectedIcon] = useState<string>('');

    const {
        form,
        Form: UpsertForm,
        Input: UpsertInput,
        Select: UpsertSelect,
        SubmitButton: UpsertSubmitButton,
    } = useUpsertForm({
        mode: isEditMode ? 'update' : 'create',
        create: {
            schema: labelSchemas.create.form,
            defaultValues: {
                name: '',
                color: '#6B7280',
            },
            onSubmit: async (data) => {
                await createMutation.mutateAsync(
                    { json: { ...data } },
                    {
                        onSuccess: () => {
                            closeModal();
                        },
                    }
                );
            },
        },
        update: {
            schema: labelSchemas.updateById.form,
            defaultValues: {
                name: labelData?.name || '',
                color: labelData?.color || '#6B7280',
                icon: labelData?.icon || '',
                parentId: labelData?.parentId || undefined,
            },
            onSubmit: async (data) => {
                await updateMutation.mutateAsync(
                    { param: { id: labelId! }, json: data },
                    {
                        onSuccess: () => {
                            closeModal();
                        },
                    }
                );
            },
        },
    });

    useEffect(() => {
        if (labelData) {
            form.reset({
                name: labelData.name,
                color: labelData.color || '#6B7280',
                icon: labelData.icon || '',
                parentId: labelData.parentId || undefined,
            });
            setSelectedColor(labelData.color || '#6B7280');
            setSelectedIcon(labelData.icon || '');
        } else if (!isEditMode) {
            form.reset({
                name: '',
                color: '#6B7280',
                icon: '',
                parentId: parentId || undefined,
            });
            setSelectedColor('#6B7280');
            setSelectedIcon('');
        }
    }, [labelData, parentId, isEditMode, form]);

    const parentOptions =
        availableParents
            ?.filter((label) => !isEditMode || label.id !== labelId)
            ?.map((label) => ({
                value: label.id,
                label: label.name,
            })) || [];

    const currentName = form.watch();

    const previewLabel: TLabel = {
        id: 'new',
        color: selectedColor || DEFAULT_LABEL_COLOR,
        name: String(currentName.name) || 'Label',
        icon: selectedIcon,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: '',
        parentId: null,
        index: 0,
        imageUrl: null,
        firstParentId: null,
    };

    return (
        <UpsertForm>
            <UpsertInput name="name" label="Name" placeholder="Enter label name" />

            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Icon</label>
                    <IconPicker
                        value={selectedIcon}
                        onChange={(icon) => {
                            setSelectedIcon(icon);
                            form.setValue('icon', icon);
                        }}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Color</label>
                    <div className="flex flex-wrap gap-2">
                        {labelColors.map((color) => (
                            <button
                                key={color}
                                type="button"
                                onClick={() => {
                                    setSelectedColor(color);
                                    form.setValue('color', color);
                                }}
                                className={`h-8 w-8 rounded-full border-2 ${
                                    selectedColor === color ? 'border-gray-900' : 'border-gray-300'
                                }`}
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div>
                <Label>Parent Label</Label>
            </div>

            <UpsertSelect
                name="parentId"
                label="Parent Label"
                placeholder="Select parent label"
                options={parentOptions}
            />

            <Separator className="my-6" />

            <div className="flex items-center gap-4">
                <Label>Preview</Label>
                <LabelBadge label={previewLabel} />
            </div>

            <Separator className="my-6" />

            <UpsertSubmitButton>{isEditMode ? 'Update Label' : 'Create Label'}</UpsertSubmitButton>
        </UpsertForm>
    );
};
