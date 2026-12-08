
import { useEffect, useState } from "react";
import { Drawer } from "vaul";
import AllBoards from "../components/AllBoards";

type BoardsDrawerProps = {
  allBoards: string[][];
  title: string;
  freeSquare?: string;
};

function BoardsDrawer({ allBoards, title, freeSquare }: BoardsDrawerProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const updateScreenSize = () => setIsMobile(mediaQuery.matches);

    updateScreenSize();
    mediaQuery.addEventListener("change", updateScreenSize);

    return () => mediaQuery.removeEventListener("change", updateScreenSize);
  }, []);

  return (
    <Drawer.Root direction={isMobile ? "bottom" : "right"}>
      <Drawer.Trigger asChild>
        <button className="w-full bg-primary hover:bg-primary/80 text-white py-2 rounded-md cursor-pointer transition-colors duration-200">
          View all cards
        </button>
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-black/50" />

        <Drawer.Content
          className={`fixed z-50 flex flex-col bg-white shadow-xl outline-none ${
            isMobile
              ? "bottom-0 left-0 right-0 h-[85dvh] rounded-t-2xl"
              : "right-0 top-0 h-dvh w-full max-w-[600px] rounded-l-2xl"
          }`}
        >
          <div className="flex items-center justify-between border-b p-5">
            <div>
              <Drawer.Title className="text-xl font-bold">
                All Bingo Cards
              </Drawer.Title>
              <Drawer.Description className="text-sm text-gray-500">
                {allBoards.length} cards generated
              </Drawer.Description>
            </div>

            <Drawer.Close asChild>
              <button className="bg-primary hover:bg-primary/80 text-white py-2 rounded-md cursor-pointer transition-colors duration-200 p-2">
                Close
              </button>
            </Drawer.Close>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {title && (
              <h2 className="text-center text-xl mb-2">{title}</h2>
            )}

            <AllBoards allBoards={allBoards} freeSquare={freeSquare} />
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export default BoardsDrawer;
