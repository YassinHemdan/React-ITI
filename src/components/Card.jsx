const Card = ({ children }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden 
                    border border-gray-200 hover:shadow-lg transition-shadow">
      {children}
    </div>
  );
}

export default Card;