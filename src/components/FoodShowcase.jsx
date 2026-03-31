import foodBoard from '../assets/images/food-board.jpg'

const FoodShowcase = () => {
  return (
    <section
      className="w-full h-32 md:h-44 lg:h-56 bg-fixed bg-center bg-cover"
      style={{ backgroundImage: `url(${foodBoard})` }}
      role="img"
      aria-label="Tabla de comida El Spot"
    />
  )
}

export default FoodShowcase
