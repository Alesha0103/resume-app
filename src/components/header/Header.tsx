import { useGeneralStore } from "../../store/general";
import { Input } from "../ui/Input";
import { ImageDownload } from "./ImageDownload";

export const Header = () => {
    const { data, setName, setJobTitle, setClarification } = useGeneralStore();
    const { name, jobTitle, clarification } = data.header;

    return (
        <section className="flex justify-around items-center p-6 gap-x-4">
            <div className="text-center text-slate-200 basis-2/3">
                <Input
                    initialValue={name}
                    onSave={setName}
                    renderDisplay={(text) => (
                        <h1 className="text-2xl font-bold">{text}</h1>
                    )}
                />
                <div className="mt-2">
                    <Input
                        initialValue={jobTitle}
                        onSave={setJobTitle}
                        renderDisplay={(jobTitle) => (
                            <span className="text-xl font-semibold mt-6">
                                {jobTitle}
                            </span>
                        )}
                    />
                    {clarification && (
                        <Input
                            initialValue={clarification}
                            onSave={setClarification}
                            renderDisplay={(clarification) => (
                                <span className="text-xl font-semibold mt-6">
                                    {clarification}
                                </span>
                            )}
                        />
                    )}
                </div>
            </div>
            <div className="basis-1/3">
                <ImageDownload photosrc={data.header.userPhoto} />
            </div>
        </section>
    );
};
