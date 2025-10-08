import { Header } from "./components/Header";

export const App = () => {
    const themeColor = "#334896";

    return (
        <div
            className="max-w-6xl mx-auto bg-[var(--theme-color)]"
            style={{ "--theme-color": themeColor } as React.CSSProperties}
        >
            <Header />
        </div>
    );
};
