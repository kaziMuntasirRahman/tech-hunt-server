const express = require('express')
const router = express.Router()
const connectDB = require('../../db/mongo_client')

router.get('/products', async (req, res) => {
  console.log('Get /products api is being hit...')
  try {
    const { search, status, tag, sort, page, limit } = req.query || {}
    const query = {}

    // Case-insensitive search across product name and description.
    // The search term is escaped so it cannot inject a regex.
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      query.$or = [
        { name: { $regex: escaped, $options: 'i' } },
        { description: { $regex: escaped, $options: 'i' } }
      ]
    }
    // Filter by moderation status, e.g. ?status=pending
    if (status) {
      query.status = status
    }
    // Filter by a single tag, e.g. ?tag=AI
    if (tag) {
      query.tags = tag
    }

    const sortOptions = {
      newest: { postedDate: -1 },
      oldest: { postedDate: 1 },
      name: { name: 1 }
    }
    const sortBy = sortOptions[sort] || { postedDate: -1 }

    // Pagination is opt-in: without ?limit the endpoint still returns
    // every matching product, as before, so existing clients keep working.
    const pageNumber = Math.max(parseInt(page, 10) || 1, 1)
    const pageSize = Math.min(Math.max(parseInt(limit, 10) || 0, 0), 100)

    const { productCollection } = await connectDB()
    let cursor = productCollection.find(query).sort(sortBy)
    if (pageSize > 0) {
      cursor = cursor.skip((pageNumber - 1) * pageSize).limit(pageSize)
    }
    const result = await cursor.toArray()
    res.status(200).send(result)
  } catch (err) {
    res.status(500).send({ message: 'Server Error!', error: err.message })
  } finally {
    console.log('Get /products request finished.')
  }
})

module.exports = router
