export default function ContactButton() {
  return (
    <button className="group relative flex items-center justify-between w-[300px] h-[90px] bg-[#6674e7] rounded-full px-10 shadow-lg hover:opacity-90 transition duration-300">
      <span className="text-white text-2xl font-medium">Contact us</span>
      <span className="w-[60px] h-[60px] bg-[#6f7be8] rounded-full flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="white"
          className="w-10 h-10"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 12h14m-7-7l7 7-7 7"
          />
        </svg>
      </span>
    </button>
  );
}
