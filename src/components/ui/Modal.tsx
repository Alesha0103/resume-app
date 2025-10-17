import { useRef, type ReactNode } from "react";
import ReactDOM from "react-dom";
import { useClickOutside } from "../../hooks/useClickOutside";

interface Props {
    isOpen: boolean;
    children: ReactNode;
    closeModal: () => void;
}

export const Modal = ({ isOpen, children, closeModal }: Props) => {
    const modalRef = useRef<HTMLDivElement | null>(null);

    const portalElement = document.getElementById("portal");

    useClickOutside(modalRef, isOpen, closeModal);

    if (!portalElement || !isOpen) return null;

    return ReactDOM.createPortal(
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="w-xl h-fit bg-white rounded-xl p-4" ref={modalRef}>
                {children}
            </div>
        </div>,
        portalElement
    );
};
