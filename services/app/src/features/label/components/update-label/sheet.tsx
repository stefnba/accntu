'use client';

import { Label } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader
} from '@/components/ui/sheet';
import { useDeleteLabel } from '@/features/label/api/delete-label';
import { useGetLabel } from '@/features/label/api/get-label';
import { LabelIcon } from '@/features/label/components/label-icon';
import { storeViewUpdateLabelSheet } from '@/features/label/store/view-update-label-sheet';
import { BiLabel } from 'react-icons/bi';
import { LuPencil, LuTrash } from 'react-icons/lu';

import { UpdateLabelForm } from './update-label-form';

export const ViewUpdateLabelSheet = () => {
    const { isOpen, handleClose, id, view, setView } =
        storeViewUpdateLabelSheet();
    const { mutate: deleteLabel } = useDeleteLabel();

    const { data: label, isLoading } = useGetLabel({ id });

    if (!label || !id) return;

    return (
        <Sheet open={isOpen} onOpenChange={handleClose}>
            <SheetContent hideCloseButton={true} className="p-0 border-none">
                {view === 'update' && (
                    <>
                        <SheetHeader>Update {label?.name}</SheetHeader>
                        <SheetDescription>
                            You can create a new Label.
                        </SheetDescription>
                        <UpdateLabelForm label={label} />
                        <Button
                            size="sm"
                            variant="outline"
                            className="w-full mt-2"
                            onClick={() => setView('view')}
                        >
                            {/* <LuTrash className="size-4 mr-2" /> */}
                            Cancel
                        </Button>
                    </>
                )}
                {view === 'view' && (
                    <div className="flex flex-col h-full">
                        {/* Header */}
                        <div
                            style={{ backgroundColor: label?.color || '' }}
                            className="bg-slate-600 flex align-middle items-center px-6 h-[75px]"
                        >
                            <div className="bg-white rounded-lg">
                                <Label
                                    style={{ color: label?.color || '' }}
                                    className="size-11 p-[5px] text-white  "
                                />
                            </div>
                            <span className="ml-3 text-2xl text-white font-semibold">
                                {label?.name}
                            </span>
                        </div>

                        {/* Body */}
                        <div className="px-6 grow">
                            {label.description ||
                                (true && (
                                    <div className="mt-10">
                                        <div className="text font-medium">
                                            Description
                                        </div>
                                        <p className=" mt-1 text-sm">
                                            Lorem ipsum odor amet, consectetuer
                                            adipiscing elit. Per mauris est
                                            tempus dapibus morbi natoque metus.
                                            Pellentesque sociosqu lectus id;
                                            integer blandit molestie aliquam
                                            inceptos.
                                            {label.description}
                                        </p>
                                    </div>
                                ))}

                            <div className="mt-10 flex items-center justify-between">
                                <div className="text font-medium">
                                    Parent Label
                                </div>
                                <div className="font-semibold text-lg">
                                    Banking Finance
                                </div>
                            </div>
                            {label?.parentLabel && (
                                <div className="mt-6">
                                    <div className="text-sm text-muted-foreground">
                                        Parent Label
                                    </div>
                                    <div
                                        style={{
                                            background: label?.color || '',
                                            color: !label?.color
                                                ? 'var(--primary)'
                                                : ''
                                        }}
                                        className="text-large font-semibold border rounded-md p-2 mt-1 text-white"
                                    >
                                        {label?.parentLabel?.name ||
                                            'No Parent Label'}
                                    </div>
                                </div>
                            )}
                            {label?.childLabels &&
                                label?.childLabels.length > 0 && (
                                    <div className="mt-6">
                                        <div className="text-sm text-muted-foreground">
                                            Child Labels
                                        </div>
                                        {label?.childLabels?.map(
                                            (childLabel) => (
                                                <div
                                                    key={childLabel.id}
                                                    style={{
                                                        borderColor:
                                                            label?.color || '',
                                                        color:
                                                            label?.color || ''
                                                    }}
                                                    className="text-large font-semibold border rounded-md p-2 mt-1 border-primary text-primary"
                                                >
                                                    {childLabel.name}
                                                </div>
                                            )
                                        )}
                                    </div>
                                )}
                        </div>
                        {/* Footer */}
                        <div className="px-6 mb-8">
                            <Button
                                size="sm"
                                variant="outline"
                                className="w-full mt-2"
                                onClick={() => handleClose()}
                            >
                                {/* <LuPencil className="size-4 mr-2" /> */}
                                Close
                            </Button>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
};
