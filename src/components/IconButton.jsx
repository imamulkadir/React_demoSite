export default function IconButton({ isActive, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all ${
        isActive
          ? 'border-l-4 border-blue-400 bg-white/20 shadow-md shadow-blue-400/30'
          : 'hover:bg-white/10'
      } `}
      title={label}
    >
      {icon}
    </button>
  );
}
