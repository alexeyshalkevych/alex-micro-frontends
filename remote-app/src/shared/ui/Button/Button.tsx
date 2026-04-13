interface IButtonProps {
  text: string;
  onClick?: () => void;
}

const Button: React.FC<IButtonProps> = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 hover:cursor-pointer"
    >
      {String(text)}
    </button>
  );
};

export default Button;
