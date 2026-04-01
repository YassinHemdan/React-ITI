import { useState } from "react";
import Card from "./Card";
import Button from "./Button";

const ProductCard = ({ name, price, image, shortDescription, details }) => {
  const [showDetails, setShowDetails] = useState(false);

  const cardImg = <img src={image} alt={name} className="" />;

  const cardBody = () => {
    return (
      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800 mb-1">{name}</h2>
        <p className="text-gray-500 text-sm mb-3">{shortDescription}</p>
        <p className="text-2xl font-semibold text-green-600 mb-4">${price}</p>

        <Button text="Show Details" onClick={() => setShowDetails(true)} />

        {showDetails && (
          <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-100">
            <h3 className="font-semibold text-gray-700 mb-1">Product Details:</h3>
            <p className="text-gray-600 text-sm">{details}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <Card>
      {cardImg}
      {cardBody()}
    </Card>
  );
}

export default ProductCard;