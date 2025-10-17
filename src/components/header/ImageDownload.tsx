import { useRef } from "react";
import { useModal } from "../../hooks/useModal";
import { useGeneralStore } from "../../store/general";
import { CropImage } from "../ui/CropImage";
import UserPlaceholder from "../../assets/user-placeholder.jpg";

interface Props {
    photosrc?: string;
}

export const ImageDownload = ({ photosrc }: Props) => {
    const { openModal, closeModal, Modal } = useModal();
    const { setUserPhoto } = useGeneralStore();

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            openCropModal(result);
        };
        reader.readAsDataURL(file);
        e.target.value = "";
    };

    const onSave = (photo: string) => {
        setUserPhoto(photo);
        closeModal();
    };

    const openCropModal = (src: string) => {
        openModal(
            <CropImage imageSrc={src} onSave={onSave} onCancel={closeModal} />
        );
    };

    const handlePhotoClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="cursor-pointer">
            <img
                src={photosrc || UserPlaceholder}
                alt="user"
                className="rounded-full h-30 object-cover"
                onClick={handlePhotoClick}
            />

            <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
            />

            <Modal />
        </div>
    );
};
