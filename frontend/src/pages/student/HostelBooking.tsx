import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../../components/StudentSidebar'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Room {
  id: string
  number: string
  capacity: number
  occupied: number
  occupants: string[]
}

interface Block {
  id: string
  name: string
  gender: 'Male' | 'Female'
  capacity: number
  occupied: number
  rooms: Room[]
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const BLOCKS: Block[] = [
  {
    id: 'a', name: 'Block A', gender: 'Female', capacity: 100, occupied: 98,
    rooms: [
      { id: 'a1', number: 'A01', capacity: 4, occupied: 4, occupants: ['Fashola Amina', 'Okonkwo Ngozi', 'Adeleke Folake', 'Bello Fatima'] },
      { id: 'a2', number: 'A02', capacity: 4, occupied: 4, occupants: ['Ibrahim Zainab', 'Musa Halima', 'Yusuf Aisha', 'Sule Maryam'] },
      { id: 'a3', number: 'A03', capacity: 4, occupied: 3, occupants: ['Eze Chidinma', 'Obi Adaeze', 'Nwachukwu Chiamaka'] },
      { id: 'a4', number: 'A04', capacity: 4, occupied: 4, occupants: ['Dada Bukola', 'Akin Toyin', 'Leke Sade', 'Tunde Bisi'] },
      { id: 'a5', number: 'A05', capacity: 4, occupied: 2, occupants: ['Coker Shade', 'Martins Temi'] },
    ],
  },
  {
    id: 'b', name: 'Block B', gender: 'Female', capacity: 100, occupied: 87,
    rooms: [
      { id: 'b1', number: 'B01', capacity: 4, occupied: 4, occupants: ['Okafor Ifeoma', 'Chukwu Adaora', 'Nkem Obiora', 'Ugochi Eze'] },
      { id: 'b2', number: 'B02', capacity: 4, occupied: 2, occupants: ['Taiwo Funke', 'Kehinde Yinka'] },
      { id: 'b3', number: 'B03', capacity: 4, occupied: 4, occupants: ['Salami Remi', 'Afolabi Kemi', 'Olawale Bimpe', 'Adeyemi Lola'] },
      { id: 'b4', number: 'B04', capacity: 4, occupied: 0, occupants: [] },
      { id: 'b5', number: 'B05', capacity: 4, occupied: 3, occupants: ['Makinde Sola', 'Femi Dupe', 'Rasheed Lara'] },
    ],
  },
  {
    id: 'c', name: 'Block C', gender: 'Male', capacity: 100, occupied: 92,
    rooms: [
      { id: 'c1', number: 'C01', capacity: 4, occupied: 4, occupants: ['Adebayo Samuel', 'Okonkwo Chidi', 'Bello Toyin', 'Nwachukwu Emeka'] },
      { id: 'c2', number: 'C02', capacity: 4, occupied: 4, occupants: ['Ibrahim Yusuf', 'Musa Kabir', 'Sani Umar', 'Garba Ismail'] },
      { id: 'c3', number: 'C03', capacity: 4, occupied: 3, occupants: ['Eze Chukwudi', 'Obi Ifeanyi', 'Nwosu Kelechi'] },
      { id: 'c4', number: 'C04', capacity: 4, occupied: 4, occupants: ['Dada Segun', 'Akin Femi', 'Leke Tunde', 'Cole Biodun'] },
      { id: 'c5', number: 'C05', capacity: 4, occupied: 1, occupants: ['Martins Deji'] },
    ],
  },
  {
    id: 'd', name: 'Block D', gender: 'Male', capacity: 100, occupied: 71,
    rooms: [
      { id: 'd1', number: 'D01', capacity: 4, occupied: 2, occupants: ['Salako Gbenga', 'Owolabi Dare'] },
      { id: 'd2', number: 'D02', capacity: 4, occupied: 4, occupants: ['Taiwo Lekan', 'Kehinde Lanre', 'Remi Bola', 'Sola Wale'] },
      { id: 'd3', number: 'D03', capacity: 4, occupied: 0, occupants: [] },
      { id: 'd4', number: 'D04', capacity: 4, occupied: 3, occupants: ['Makinde Kunle', 'Femi Ayo', 'Rasheed Tola'] },
      { id: 'd5', number: 'D05', capacity: 4, occupied: 4, occupants: ['Afolabi Seun', 'Olawale Niyi', 'Adeyemi Jide', 'Coker Ade'] },
    ],
  },
]

const STUDENT_HOSTEL = { blockId: 'c', roomId: 'c1' }
const PLATFORM_FEE = 500
const HOSTEL_FEE = 24000

// ─── Helpers ──────────────────────────────────────────────────────────────────

function roomStatus(room: Room): 'full' | 'available' | 'empty' {
  if (room.occupied === 0) return 'empty'
  if (room.occupied >= room.capacity) return 'full'
  return 'available'
}

const STATUS_COLORS = {
  full:      { bg: '#FFEBEE', border: '#EF9A9A', text: '#C62828', label: 'Full'      },
  available: { bg: '#E8F5E9', border: '#A5D6A7', text: '#1B5E20', label: 'Available' },
  empty:     { bg: '#F5F5F5', border: '#E0E0E0', text: '#757575', label: 'Empty'     },
}

const fmt = (n: number) =>
  '₦' + n.toLocaleString('en-NG', { minimumFractionDigits: 2 })

// ─── Component ────────────────────────────────────────────────────────────────

export default function HostelBooking() {
  const navigate = useNavigate()
  const [activeBlock, setActiveBlock] = useState<string>('c')
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [booked, setBooked] = useState(true) // student already has a room

  const block = BLOCKS.find(b => b.id === activeBlock)!
  const occupancyPct = Math.round((block.occupied / block.capacity) * 100)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F4F6F8', fontFamily: "'Segoe UI', Inter, sans-serif" }}>
      <StudentSidebar activeItem="Hostel" pendingPayments={1} />

      <main style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Topbar */}
        <header style={{ background: '#fff', borderBottom: '1px solid #E0E0E0', padding: '0.875rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A1A' }}>Hostel booking</div>
            <div style={{ fontSize: 12, color: '#616161', marginTop: 1 }}>2024/2025 academic session · Browse available rooms</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20, cursor: 'pointer' }}>🔔</span>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#1B5E20', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>AS</div>
          </div>
        </header>

        <div style={{ padding: '1.75rem 2rem', flex: 1 }}>

          {/* Already booked banner */}
          {booked && (
            <div style={{ background: '#E8F5E9', border: '1px solid #A5D6A7', borderRadius: 12, padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 20 }}>🏠</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#1B5E20' }}>You are currently assigned to Block C · Room C01</div>
                  <div style={{ fontSize: 12, color: '#388E3C', marginTop: 2 }}>Hostel fee paid · 2024/2025 session · Bed 1</div>
                </div>
              </div>
              <span style={{ background: '#1B5E20', color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20 }}>Active</span>
            </div>
          )}

          {/* Block cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
            {BLOCKS.map(b => {
              const pct = Math.round((b.occupied / b.capacity) * 100)
              const isActive = b.id === activeBlock
              return (
                <div
                  key={b.id}
                  onClick={() => { setActiveBlock(b.id); setSelectedRoom(null) }}
                  style={{ background: '#fff', border: `2px solid ${isActive ? '#1B5E20' : '#E0E0E0'}`, borderRadius: 12, padding: '1rem 1.25rem', cursor: 'pointer', transition: 'border-color 0.15s' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1A1A' }}>{b.name}</div>
                    <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: b.gender === 'Female' ? '#FCE4EC' : '#E3F2FD', color: b.gender === 'Female' ? '#C2185B' : '#1565C0' }}>{b.gender}</span>
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: isActive ? '#1B5E20' : '#1A1A1A', marginBottom: 2 }}>{b.occupied}<span style={{ fontSize: 13, fontWeight: 400, color: '#9E9E9E' }}>/{b.capacity}</span></div>
                  <div style={{ fontSize: 11, color: '#9E9E9E', marginBottom: 8 }}>beds occupied</div>
                  <div style={{ height: 4, background: '#E0E0E0', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: pct >= 95 ? '#C62828' : pct >= 80 ? '#F9A825' : '#1B5E20', borderRadius: 2 }} />
                  </div>
                  <div style={{ fontSize: 11, color: '#9E9E9E', marginTop: 4 }}>{pct}% occupancy</div>
                </div>
              )
            })}
          </div>

          {/* Room grid + detail panel */}
          <div style={{ display: 'grid', gridTemplateColumns: selectedRoom ? '1fr 320px' : '1fr', gap: 20 }}>

            {/* Room grid */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#616161', textTransform: 'uppercase' as const, letterSpacing: '0.06em' }}>
                  {block.name} — {block.gender} Hostel · {occupancyPct}% occupied
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  {(['full', 'available', 'empty'] as const).map(s => (
                    <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#757575' }}>
                      <div style={{ width: 10, height: 10, borderRadius: 2, background: STATUS_COLORS[s].bg, border: `1px solid ${STATUS_COLORS[s].border}` }} />
                      {STATUS_COLORS[s].label}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
                {block.rooms.map(room => {
                  const status = roomStatus(room)
                  const colors = STATUS_COLORS[status]
                  const isSelected = selectedRoom?.id === room.id
                  const isStudentRoom = STUDENT_HOSTEL.blockId === activeBlock && STUDENT_HOSTEL.roomId === room.id

                  return (
                    <div
                      key={room.id}
                      onClick={() => setSelectedRoom(isSelected ? null : room)}
                      style={{ background: colors.bg, border: `2px solid ${isSelected ? '#1B5E20' : colors.border}`, borderRadius: 12, padding: '1.25rem 1rem', cursor: 'pointer', textAlign: 'center' as const, position: 'relative' as const, transition: 'border-color 0.15s' }}
                    >
                      {isStudentRoom && (
                        <div style={{ position: 'absolute' as const, top: 6, right: 6, background: '#1B5E20', color: '#fff', fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 10 }}>YOU</div>
                      )}
                      <div style={{ fontSize: 16, marginBottom: 6 }}>🛏️</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1A1A', marginBottom: 2 }}>{room.number}</div>
                      <div style={{ fontSize: 11, color: colors.text, fontWeight: 600 }}>{room.occupied}/{room.capacity} beds</div>
                      <div style={{ marginTop: 6 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, background: colors.border, color: colors.text }}>{colors.label}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Detail panel */}
            {selectedRoom && (() => {
              const status = roomStatus(selectedRoom)
              const availableBeds = selectedRoom.capacity - selectedRoom.occupied
              const isStudentRoom = STUDENT_HOSTEL.blockId === activeBlock && STUDENT_HOSTEL.roomId === selectedRoom.id

              return (
                <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 14 }}>
                  <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, padding: '1.25rem 1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{block.name} · Room {selectedRoom.number}</div>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: STATUS_COLORS[status].bg, color: STATUS_COLORS[status].text }}>{STATUS_COLORS[status].label}</span>
                    </div>

                    {/* Occupants */}
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#9E9E9E', textTransform: 'uppercase' as const, letterSpacing: '0.06em', marginBottom: 8 }}>Occupants</div>
                    {selectedRoom.occupants.map((name, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid #FAFAFA' }}>
                        <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#E8F5E9', color: '#1B5E20', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          {name.split(' ').map(w => w[0]).join('')}
                        </div>
                        <span style={{ fontSize: 12.5, color: '#1A1A1A' }}>{name}</span>
                        {isStudentRoom && i === 0 && <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 700, color: '#1B5E20' }}>You</span>}
                      </div>
                    ))}

                    {/* Available beds */}
                    {availableBeds > 0 && Array.from({ length: availableBeds }).map((_, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid #FAFAFA' }}>
                        <div style={{ width: 26, height: 26, borderRadius: '50%', border: '2px dashed #C8E6C9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ fontSize: 14, color: '#A5D6A7' }}>+</span>
                        </div>
                        <span style={{ fontSize: 12, color: '#9E9E9E', fontStyle: 'italic' }}>Available bed</span>
                      </div>
                    ))}
                  </div>

                  {/* Booking summary */}
                  {!isStudentRoom && status !== 'full' && (
                    <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, padding: '1.25rem 1.5rem' }}>
                      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Booking summary</div>
                      {[
                        { label: 'Hostel fee',     amount: HOSTEL_FEE    },
                        { label: 'Platform fee',   amount: PLATFORM_FEE  },
                      ].map(row => (
                        <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '7px 0', borderBottom: '1px solid #F5F5F5' }}>
                          <span style={{ color: '#616161' }}>{row.label}</span>
                          <span style={{ fontWeight: 500 }}>{fmt(row.amount)}</span>
                        </div>
                      ))}
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 700, padding: '10px 0 4px' }}>
                        <span>Total</span>
                        <span style={{ color: '#1B5E20' }}>{fmt(HOSTEL_FEE + PLATFORM_FEE)}</span>
                      </div>
                      <button
                        onClick={() => navigate('/student/pay-fees')}
                        style={{ width: '100%', marginTop: 12, background: '#1B5E20', border: 'none', borderRadius: 8, padding: 12, fontSize: 13, fontWeight: 600, color: '#fff', cursor: 'pointer', fontFamily: 'inherit' }}
                      >
                        Book this room →
                      </button>
                    </div>
                  )}

                  {isStudentRoom && (
                    <div style={{ background: '#E8F5E9', border: '1px solid #A5D6A7', borderRadius: 12, padding: '1rem 1.25rem', textAlign: 'center' as const }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#1B5E20', marginBottom: 4 }}>This is your current room</div>
                      <div style={{ fontSize: 12, color: '#388E3C' }}>Hostel fee paid · Active for 2024/2025</div>
                    </div>
                  )}
                </div>
              )
            })()}
          </div>
        </div>
      </main>
    </div>
  )
}