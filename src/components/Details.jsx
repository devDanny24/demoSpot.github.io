import { motion } from 'framer-motion'

const Details = () => {
  // Unsplash food images
  const foodImages = [
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80&auto=format&fit=crop', // pizza
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80&auto=format&fit=crop', // salad
    'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80&auto=format&fit=crop', // burger
  ]

  return (
    <section className="bg-gradient-to-b from-orange-50 to-white px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Decorative Food Images */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 flex justify-center gap-4 md:gap-8"
        >
          {foodImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="h-24 w-24 overflow-hidden rounded-full shadow-lg md:h-32 md:w-32"
            >
              <img
                src={img}
                alt="Delicious food"
                className="h-full w-full object-cover"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="mb-8 text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl">
            We're Opening Soon!
          </h2>

          <div className="space-y-6 text-lg leading-relaxed text-gray-700 md:text-xl">
            <p>
              Get ready for an unforgettable culinary experience! We're thrilled to announce our{' '}
              <span className="font-semibold text-primary">grand opening weekend</span>, and we want YOU to be part of this exciting journey.
            </p>

            <p className="rounded-xl bg-orange-100 p-6 text-left shadow-md">
              <span className="text-2xl">🎁</span> Here's the deal: Follow any{' '}
              <span className="font-bold text-primary">2 out of 3</span> of our social media accounts, and when you visit us during our grand opening weekend, show us your follows to receive a{' '}
              <span className="font-bold text-secondary">FREE sample dish or surprise treat</span> on us!
            </p>

            <p>
              Whether it's a mouthwatering appetizer, a signature dessert, or a chef's special creation, we promise it'll be absolutely{' '}
              <span className="font-bold text-primary">DELICIOUS</span>!
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block rounded-xl bg-gradient-to-r from-primary to-secondary px-8 py-4 text-xl font-bold text-white shadow-lg"
            >
              See you soon! 🍽️
            </motion.div>
          </div>
        </motion.div>

        {/* Additional Food Images */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {[
            'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80&auto=format&fit=crop',
          ].map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="overflow-hidden rounded-xl shadow-lg"
            >
              <img
                src={img}
                alt="Restaurant food"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Details
