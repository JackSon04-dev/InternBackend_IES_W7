import express, { Request, Response } from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import Product from './models/productModel.js'

const app = express()
const port = 5001

// Kết nối Database
connectDB()

app.use(express.json())
app.use(cors())

// API lấy tất cả sản phẩm
app.get('/products', async (req: Request, res: Response) => {
  try {
    const products = await Product.find({ isActive: true })
    res.json(products)
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi lấy danh sách sản phẩm' })
  }
})

// API tìm kiếm sản phẩm theo tên
app.get('/search', async (req: Request, res: Response) => {
  try {
    const { name } = req.query

    if (!name || typeof name !== 'string') {
      return res
        .status(400)
        .json({ error: 'Vui lòng cung cấp từ khóa tìm kiếm hợp lệ' })
    }

    const products = await Product.find({
      name: new RegExp(name, 'i'),
      isActive: true
    })

    if (products.length === 0) {
      return res.json({
        message: 'Không tìm thấy sản phẩm nào khớp với từ khóa'
      })
    }

    res.json(products)
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi tìm kiếm sản phẩm' })
  }
})

app.listen(port, () => {
  console.log(
    `🚀 Task 5: MiniSearch API is running at http://localhost:${port}`
  )
})
