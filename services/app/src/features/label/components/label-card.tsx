import { SelectLabelSchema } from '@db/schema';
import { z } from 'zod';

import { LabelIcon } from './label-icon';

interface Props {
    // label: TLabelsResponse[0];
    label: z.infer<typeof SelectLabelSchema>;
    onClick?: () => void;
    action?: React.ReactNode;
}

export const LabelCard: React.FC<Props> = ({ label, onClick, action }) => {
    return (
        <div
            onClick={onClick}
            style={{
                backgroundColor: label?.color ? `${label.color}66` : 'primary',
                border: `1px solid ${label?.color || 'primary'}`
            }}
            className="flex items-center group rounded-lg hover:opacity-90 cursor-pointer h-11"
        >
            <LabelIcon
                color={label.color}
                className="group-hover:scale-[1.03] rounded-r-none"
            />

            <span className="font-medium ml-[10px] group-hover:scale-[1.01]">
                {label.name}
            </span>
            {action && (
                <div className="opacity-0 group-hover:opacity-100 ml-auto">
                    {action}
                </div>
            )}
        </div>
        // <div
        //     className=" group cursor-pointer p-2 flex py-2 align-middle items-center rounded-md"
        //     onClick={onClick}
        // >
        //     <LabelIcon
        //         className="group-hover:opacity-75 text-white"
        //         // style={{ backgroundColor: `${label?.color}CC` || 'primary' }}
        //         color={label?.color}
        //     />
        //     <div
        //         style={{ color: 'white' }}
        //         className="ml-2 text-lg font-semibold"
        //     >
        //         {label.name}
        //     </div>
        //
        // </div>
    );
};
