import { useCallback, useState } from "react";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "../../utils";
import { useGeneralStore } from "../../store/general";

interface Props {
    imageSrc: string | null;
    onSave: any;
    onCancel: () => void;
}

export const CropImage = ({ imageSrc, onSave, onCancel }: Props) => {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

    const { themeColor } = useGeneralStore();

    const onCropComplete = useCallback(
        (
            _: { x: number; y: number; width: number; height: number },
            croppedAreaPixels: {
                x: number;
                y: number;
                width: number;
                height: number;
            }
        ) => {
            setCroppedAreaPixels(croppedAreaPixels);
        },
        [imageSrc]
    );

    const handleSave = useCallback(async () => {
        if (!imageSrc || !croppedAreaPixels) return;

        const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);

        onSave?.(croppedImage);
    }, [imageSrc, croppedAreaPixels]);

    return (
        <div
            className="bg-white rounded-lg flex flex-col items-center gap-4"
            style={{ "--theme-color": themeColor } as React.CSSProperties}
        >
            <div className="relative w-full h-80 bg-[var(--theme-color)]/50 rounded-lg overflow-hidden">
                <Cropper
                    image={imageSrc!}
                    crop={crop}
                    zoom={zoom}
                    aspect={1}
                    cropShape="round"
                    showGrid={false}
                    onCropChange={setCrop}
                    onZoomChange={setZoom}
                    onCropComplete={onCropComplete}
                />
            </div>
            <div className="flex gap-2 mt-4">
                <button
                    onClick={handleSave}
                    className="bg-green-600 w-20 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                    Save
                </button>
                <button
                    onClick={onCancel}
                    className="bg-gray-400 w-20 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};
