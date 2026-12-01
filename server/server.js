
import express from 'express'
import { createClient } from '@supabase/supabase-js'
import cors from 'cors'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
)

const app = express()

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

// GET: Retrieve all notes
app.get('/notes', async (req, res) => {
  const { data, error } = await supabase
    .from('notes')
    .select()
    .order('id')

  if (error) {
    return res.status(500).json({ error: error.message })
  }

  res.json(data)
})

// POST: Add a new note

app.post('/notes', async (req, res) => {
  const { title, body } = req.body

  if (!title?.trim() || !body?.trim()) {
    return res.status(400).json({
      error: 'Title and body are required',
    })
  }

  const { data, error } = await supabase
    .from('notes')
    .insert({
      title: title.trim(),
      body: body.trim(),
    })
    .select()
    .single()

  if (error) {
    return res.status(500).json({ error: error.message })
  }

  res.status(201).json(data)
})


// DELETE: Remove a note
app.delete('/notes/:id', async (req, res) => {
  const { id } = req.params

  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', id)

  if (error) {
    return res.status(500).json({ error: error.message })
  }

  res.status(204).end()
})

// Start server
app.listen(3000, (error) => {
  if (error) throw error
  console.log('Server running at http://localhost:3000')
})
