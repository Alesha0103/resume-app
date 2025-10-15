import { useEffect, useRef, type ReactNode } from "react";
import ReactDOM from "react-dom";

interface Props {
    isOpen: boolean;
    children: ReactNode;
    closeModal: () => void;
}

export const Modal = ({ isOpen, children, closeModal }: Props) => {
    const modalRef = useRef<HTMLDivElement | null>(null);

    const portalElement = document.getElementById("portal");

    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (e: MouseEvent) => {
            if (
                modalRef.current &&
                !modalRef.current.contains(e.target as Node)
            ) {
                closeModal();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, closeModal]);

    if (!portalElement || !isOpen) return null;

    return ReactDOM.createPortal(
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="w-xl h-2/3 bg-white rounded-xl p-4" ref={modalRef}>
                {children}
            </div>
        </div>,
        portalElement
    );
};
