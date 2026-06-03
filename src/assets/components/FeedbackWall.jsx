import { useState } from 'react'
import { MessageCircle } from 'lucide-react'

const INITIAL = [
  { id: 1, name: 'Tamana', rating: 5, comment: 'Clean portfolio 🔥' },
  { id: 2, name: 'Samira', rating: 4, comment: 'Love the design' },
]

function Stars({ rating }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1,2,3,4,5].map(n => (
        <span key={n} style={{ color: n <= rating ? '#FBBF24' : '#94A3B8' }}>
          ★
        </span>
      ))}
    </div>
  )
}

export default function FeedbackWall({ isDark }) {
  const [list, setList] = useState(INITIAL)
  const [form, setForm] = useState({ name: '', comment: '', rating: 0 })

  const bg = isDark ? '#0F172A' : '#F8FAFC'
  const card = isDark ? '#1E293B' : '#fff'

  const submit = e => {
    e.preventDefault()

    if (!form.name || !form.comment || form.rating === 0) return

    setList([
      { id: Date.now(), ...form },
      ...list
    ])

    setForm({ name: '', comment: '', rating: 0 })
  }

  return (
    <section style={{ padding: 40, background: bg }}>
      <h2 style={{ display: 'flex', gap: 8 }}>
        <MessageCircle /> Feedback Wall
      </h2>


      <form onSubmit={submit} style={{ marginBottom: 20 }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Comment"
          value={form.comment}
          onChange={e => setForm({ ...form, comment: e.target.value })}
        />

        <div style={{ margin: '10px 0' }}>
          {[1,2,3,4,5].map(n => (
            <span
              key={n}
              onClick={() => setForm({ ...form, rating: n })}
              style={{
                cursor: 'pointer',
                fontSize: 20,
                color: n <= form.rating ? '#FBBF24' : '#94A3B8'
              }}
            >
              ★
            </span>
          ))}
        </div>

        <button type="submit">Post</button>
      </form>

    
      {list.map(item => (
        <div
          key={item.id}
          style={{
            background: card,
            padding: 15,
            marginBottom: 10,
            borderRadius: 10
          }}
        >
          <strong>{item.name}</strong>
          <Stars rating={item.rating} />
          <p>{item.comment}</p>
        </div>
      ))}
    </section>
  )
}