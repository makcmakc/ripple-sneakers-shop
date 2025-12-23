import express, { Request, Response } from 'express'
import cors from 'cors'

const app = express()
const PORT = 8888

app.use(cors())
app.use(express.json())

interface Sneaker {
  id: number
  title: string
  price: number
  imageUrl: string
  isFavorite: boolean
  isAdded: boolean
}

type SortBy = 'title' | 'price' | 'price_desc'

let sneakers: Sneaker[] = [
  {
    id: 1,
    title: "Nike Blazer Mid Suede",
    price: 130,
    imageUrl: "/sneakers/sneakers-1.jpg",
    isFavorite: false,
    isAdded: false
  },
  {
    id: 2,
    title: "Adidas Ultraboost 21",
    price: 180,
    imageUrl: "/sneakers/sneakers-2.jpg",
    isFavorite: false,
    isAdded: false
  },
  {
    id: 3,
    title: "Puma RS-X",
    price: 110,
    imageUrl: "/sneakers/sneakers-3.jpg",
    isFavorite: false,
    isAdded: false
  },
  {
    id: 4,
    title: "Reebok Classic Leather",
    price: 85,
    imageUrl: "/sneakers/sneakers-4.jpg",
    isFavorite: false,
    isAdded: true
  },
  {
    id: 5,
    title: "New Balance 574",
    price: 95,
    imageUrl: "/sneakers/sneakers-5.jpg",
    isFavorite: false,
    isAdded: false
  },
  {
    id: 6,
    title: "Converse Chuck Taylor All Star",
    price: 60,
    imageUrl: "/sneakers/sneakers-6.jpg",
    isFavorite: true,
    isAdded: false
  },
  {
    id: 7,
    title: "Air Jordan 1 Retro",
    price: 170,
    imageUrl: "/sneakers/sneakers-7.jpg",
    isFavorite: false,
    isAdded: true
  },
  {
    id: 8,
    title: "Vans Old Skool",
    price: 70,
    imageUrl: "/sneakers/sneakers-8.jpg",
    isFavorite: true,
    isAdded: false
  }
]

const sortSneakers = (sneakersList: Sneaker[], sortBy: SortBy): Sneaker[] => {
  const sorted = [...sneakersList]
  
  switch (sortBy) {
    case 'title':
      return sorted.sort((a, b) => a.title.localeCompare(b.title))
    case 'price':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price_desc':
      return sorted.sort((a, b) => b.price - a.price)
    default:
      return sorted
  }
}

app.get('/api/sneakers', (req: Request, res: Response) => {
  const { sort } = req.query
  const sortBy = (sort as SortBy) || undefined
  
  const result = sortBy ? sortSneakers(sneakers, sortBy) : sneakers
  
  res.json({
    success: true,
    data: result,
    total: result.length
  })
})

app.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`)
  console.log('Available endpoints:')
  console.log(`  GET    http://localhost:${PORT}/api/sneakers`)
  console.log(`  GET    http://localhost:${PORT}/api/sneakers?sort=title`)
  console.log(`  GET    http://localhost:${PORT}/api/sneakers?sort=price`)
  console.log(`  GET    http://localhost:${PORT}/api/sneakers?sort=price_desc`)
})
