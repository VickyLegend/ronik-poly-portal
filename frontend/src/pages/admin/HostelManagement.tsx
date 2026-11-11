import { useState } from 'react'
import AdminSidebar from '../../components/AdminSidebar'

// TODO: connect to API
const BLOCKS = [
  {
    id: 'A', name: 'Block A', total: 60, gender: 'Female',
    rooms: [
      { number: 'A01', capacity: 4, occupants: ['Chisom Okafor', 'Aisha Bello', 'Ngozi Eze', 'Fatima Musa'] },
      { number: 'A02', capacity: 4, occupants: ['Blessing Ojo', 'Yetunde Adeyemi'] },
      { number: 'A03', capacity: 4, occupants: ['Grace Nwosu', 'Amaka Obi', 'Peace Eze', 'Chinwe Dike'] },
      { number: 'A04', capacity: 4, occupants: [] },
      { number: 'A05', capacity: 4, occupants: ['Halima Yusuf', 'Kemi Adebayo'] },
    ],
  },
  {
    id: 'B', name: 'Block B', total: 60, gender: 'Male',
    rooms: [
      { number: 'B01', capacity: 4, occupants: ['Samuel Adebayo', 'Tunde Ogunleye', 'Emeka Nwosu', 'Biodun Adeyemi'] },
      { number: 'B02', capacity: 4, occupants: ['Chidi Okonkwo', 'Yusuf Musa'] },
      { number: 'B03', capacity: 4, occupants: ['Seun Adewale', 'Femi Olawale', 'Dare Ajayi'] },
      { number: 'B04', capacity: 4, occupants: ['Niyi Oladele', 'Kayode Abiodun', 'Olumide Taiwo', 'Dayo Alabi'] },
      { number: 'B05', capacity: 4, occupants: [] },
    ],
  },
  {
    id: 'C', name: 'Block C', total: 48, gender: 'Female',
    rooms: [
      { number: 'C01', capacity: 4, occupants: ['Nneka Obi', 'Uche Nwosu', 'Ifeoma Eze'] },
      { number: 'C02', capacity: 4, occupants: ['Taiwo Afolabi', 'Kehinde Afolabi', 'Sade Okafor', 'Bisi Adeleke'] },
      { number: 'C03', capacity: 4, occupants: [] },
      { number: 'C04', capacity: 4, occupants: ['Zainab Aliyu', 'Maryam Bello'] },
      { number: 'C05', capacity: 4, occupants: ['Adaeze Okafor', 'Chiamaka Ike', 'Oluchi Nze', 'Ebere Obi'] },
    ],
  },
  {
    id: 'D', name: 'Block D', total: 48, gender: 'Male',
    rooms: [
      { number: 'D01', capacity: 4, occupants: ['Abdul Musa', 'Ibrahim Aliyu', 'Hassan Bello', 'Mustapha Yusuf'] },
      { number: 'D02', capacity: 4, occupants: ['Olu Martins', 'Bayo Ogundimu'] },
      { number: 'D03', capacity: 4, occupants: ['Chukwudi Obi', 'Ifeanyi Eze', 'Obinna Nwosu', 'Uchenna Okonkwo'] },
      { number: 'D04', capacity: 4, occupants: ['Rotimi Adebayo', 'Lanre Oyelaran'] },
      { number: 'D05', capacity: 4, occupants: [] },
    ],
  },
]

type Room = typeof BLOCKS[0]['rooms'][0]

function roomStatus(room: Room): 'full' | 'partial' | 'empty' {
  if (room.occupants.length === 0) return 'empty'
  if (room.occupants.length >= room.capacity) return 'full'
  return 'partial'
}

const STATUS_COLORS = {
  full:    { bg: '#FFEBEE', border: '#EF9A9A', label: 'Full',      dot: 'var(--red)'   },
  partial: { bg: '#E8F5E9', border: '#A5D6A7', label: 'Available', dot: 'var(--green)' },
  empty:   { bg: '#F5F5F5', border: 'var(--border)', label: 'Empty', dot: '#9E9E9E'    },
}

export default function HostelManagement() {
  const [activeBlock, setActiveBlock] = useState('A')
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)

  const block = BLOCKS.find(b => b.id === activeBlock)!

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      <AdminSidebar activeItem="Hostel" documentRequestCount={7} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{
          background: '#fff', borderBottom: '1px solid var(--border)',
          padding: '0.875rem 2rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Hostel management</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 1 }}>
              Room allocations, occupancy and bed status
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button style={{
              background: 'var(--green)', color: '#fff',
              border: 'none', borderRadius: 8,
              padding: '7px 16px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
            }}>
              + Manual allocation
            </button>
            <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
            <span style={{
              background: 'var(--green-light)', color: 'var(--green)',
              fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20,
            }}>Super Admin</span>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: '#0D3B11', color: '#fff',
              fontSize: 12, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>DA</div>
          </div>
        </header>

        {/* Page body */}
        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* Block selector cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: '1.5rem' }}>
            {BLOCKS.map(b => {
              const occupied = b.rooms.reduce((s, r) => s + r.occupants.length, 0)
              const capacity = b.rooms.reduce((s, r) => s + r.capacity, 0)
              const pct = Math.round((occupied / capacity) * 100)
              const isActive = activeBlock === b.id
              return (
                <div
                  key={b.id}
                  onClick={() => { setActiveBlock(b.id); setSelectedRoom(null) }}
                  style={{
                    background: isActive ? 'var(--green)' : '#fff',
                    border: `1px solid ${isActive ? 'var(--green)' : 'var(--border)'}`,
                    borderRadius: 12, padding: '1.1rem 1.25rem',
                    cursor: 'pointer', transition: 'all 0.15s',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: isActive ? '#fff' : 'var(--text)' }}>
                      {b.name}
                    </div>
                    <span style={{
                      fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20,
                      background: isActive ? 'rgba(255,255,255,0.2)' : b.gender === 'Female' ? '#FCE4EC' : '#E3F2FD',
                      color: isActive ? '#fff' : b.gender === 'Female' ? '#880E4F' : '#0D47A1',
                    }}>{b.gender}</span>
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: isActive ? '#fff' : 'var(--text)', lineHeight: 1 }}>
                    {occupied}/{capacity}
                  </div>
                  <div style={{ fontSize: 11, color: isActive ? 'rgba(255,255,255,0.7)' : 'var(--text3)', marginTop: 2 }}>
                    {pct}% occupied
                  </div>
                  {/* Mini bar */}
                  <div style={{ height: 4, background: isActive ? 'rgba(255,255,255,0.2)' : 'var(--border)', borderRadius: 2, marginTop: 10, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${pct}%`,
                      background: isActive ? '#fff' : pct >= 90 ? 'var(--red)' : 'var(--green)',
                      borderRadius: 2,
                    }} />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Room grid + detail panel */}
          <div style={{ display: 'grid', gridTemplateColumns: selectedRoom ? '1fr 300px' : '1fr', gap: 16 }}>

            {/* Room grid */}
            <div>
              {/* Legend */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)' }}>
                  {block.name} — {block.gender}
                </span>
                <div style={{ flex: 1 }} />
                {Object.entries(STATUS_COLORS).map(([key, val]) => (
                  <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: val.dot }} />
                    <span style={{ fontSize: 11, color: 'var(--text2)' }}>{val.label}</span>
                  </div>
                ))}
              </div>

              {/* Tiles */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                {block.rooms.map(room => {
                  const status = roomStatus(room)
                  const { bg, border } = STATUS_COLORS[status]
                  const isSelected = selectedRoom?.number === room.number
                  const available = room.capacity - room.occupants.length
                  return (
                    <div
                      key={room.number}
                      onClick={() => setSelectedRoom(isSelected ? null : room)}
                      style={{
                        background: bg,
                        border: `2px solid ${isSelected ? 'var(--green)' : border}`,
                        borderRadius: 10, padding: '1rem',
                        cursor: 'pointer', transition: 'border-color 0.15s',
                        boxShadow: isSelected ? '0 0 0 3px var(--green-light)' : 'none',
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{room.number}</div>
                      <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 6 }}>
                        {room.occupants.length}/{room.capacity} beds
                      </div>
                      {/* Bed dots */}
                      <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                        {Array.from({ length: room.capacity }).map((_, i) => (
                          <div key={i} style={{
                            width: 10, height: 10, borderRadius: 2,
                            background: i < room.occupants.length
                              ? (status === 'full' ? 'var(--red)' : 'var(--green)')
                              : 'var(--border2)',
                          }} />
                        ))}
                      </div>
                      {available > 0 && (
                        <div style={{ fontSize: 10, color: 'var(--green)', marginTop: 5, fontWeight: 600 }}>
                          {available} bed{available > 1 ? 's' : ''} free
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Room detail panel */}
            {selectedRoom && (
              <div style={{ position: 'sticky', top: 76, alignSelf: 'start' }}>
                <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
                  {/* Header */}
                  <div style={{
                    padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>Room {selectedRoom.number}</div>
                      <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 1 }}>
                        {selectedRoom.occupants.length}/{selectedRoom.capacity} beds occupied
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedRoom(null)}
                      style={{ background: 'none', border: 'none', fontSize: 16, cursor: 'pointer', color: 'var(--text3)' }}
                    >×</button>
                  </div>

                  {/* Occupants */}
                  <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', marginBottom: 10 }}>Occupants</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {Array.from({ length: selectedRoom.capacity }).map((_, i) => {
                        const name = selectedRoom.occupants[i]
                        return name ? (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                              width: 28, height: 28, borderRadius: '50%',
                              background: 'var(--green-light)', color: 'var(--green)',
                              fontSize: 10, fontWeight: 700,
                              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                            }}>
                              {name.split(' ').map((n: string) => n[0]).join('')}
                            </div>
                            <span style={{ fontSize: 13 }}>{name}</span>
                          </div>
                        ) : (
                          <div key={i} style={{
                            height: 36, borderRadius: 8,
                            border: '1.5px dashed var(--border2)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>
                            <span style={{ fontSize: 11, color: 'var(--text3)' }}>Empty bed</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      { label: 'Assign student', icon: '➕', primary: true  },
                      { label: 'Swap room',       icon: '🔄', primary: false },
                      { label: 'Remove occupant', icon: '✕',  primary: false, danger: true },
                    ].map(action => (
                      <button
                        key={action.label}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 8,
                          background: action.primary ? 'var(--green)' : action.danger ? 'var(--red-bg)' : 'var(--surface2)',
                          color: action.primary ? '#fff' : action.danger ? 'var(--red)' : 'var(--text)',
                          border: `1px solid ${action.primary ? 'var(--green)' : action.danger ? '#FFCDD2' : 'var(--border)'}`,
                          borderRadius: 8, padding: '9px 12px',
                          fontSize: 12, fontWeight: 500, cursor: 'pointer', width: '100%',
                        }}
                      >
                        <span>{action.icon}</span>
                        <span>{action.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}