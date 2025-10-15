import UserPlaceholder from "../assets/user-placeholder.jpg";
import { useModal } from "../hooks/useModal";

interface Props {
    photosrc?: string;
}

export const PhotoDownload = ({ photosrc }: Props) => {
    const { openModal, closeModal, Modal } = useModal();

    const downloadPhoto = () => {};

    return (
        <div className="cursor-pointer" onClick={downloadPhoto}>
            <img
                src={photosrc || UserPlaceholder}
                alt="user"
                className="rounded-full h-30"
            />
            <Modal />
        </div>
    );
};
