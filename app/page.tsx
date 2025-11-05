import { TiptapEditor } from './components/editor/TiptapEditor';
import DraftHeader from './components/ui/DraftHeader';
import Document from './components/ui/Document';

export default function Home() {

  return (
    <div className="flex items-center justify-center">
      <main className="w-full mt-[45px] mx-[5px]">
        <div className='flex items-center justify-between h-[44px] border border-solid rounded-t-lg border-[#EAEAEC] bg-white'>
          <DraftHeader />
        </div>
        <div className='flex justify-center border border-solid h-[calc(100vh-45px-44px)] border-[#EAEAEC]'>
          {/* <TiptapEditor autoFocus={false} /> */}
          <div className='max-w-[900px] h-full'>
            <Document />
          </div>
        </div>
      </main>
    </div>
  );
}


/* Frame 427318844 */

/* Auto layout */
// display: flex;
// flex-direction: column;
// align-items: center;
// padding: 30px 23px;
// gap: 30px;

// position: absolute;
// width: 900px;
// max-width: 900px;
// height: 986px;
// left: calc(50% - 900px/2);
// top: 44px;

