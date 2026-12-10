type Props = {
  selected: boolean;
  clearSelect?: () => void;
};

const Header = ({ selected, clearSelect }: Props) => {
  return (
    <header className="h-14 flex justify-between items-center bg-[#030718] px-4 py-2">
      <a href="/">
        <h1 className="inline-block font-bold text-amber-400 tracking-widest">
          MOVIE PICK
        </h1>
      </a>

      <section>
        <ul className="flex items-center gap-2 text-gray-300">
          {/* TODO: 찜 개수 */}
          {selected && (
            <>
              <li
                className="px-3 py-1 bg-amber-500 rounded-full text-gray-800 font-medium cursor-pointer"
                onClick={clearSelect}
              >
                목록
              </li>
              <a href="#info">
                <li className="p-2">소개</li>
              </a>
              <a href="#cast">
                <li className="p-2">출연진</li>
              </a>
              <a href="#review">
                <li className="p-2">리뷰</li>
              </a>
            </>
          )}
        </ul>
      </section>
    </header>
  );
};

export default Header;
