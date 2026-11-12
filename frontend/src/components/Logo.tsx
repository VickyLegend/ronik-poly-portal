interface LogoProps {
  size?: number
}

export default function Logo({ size = 32 }: LogoProps) {
  return (
    <img
      src="/logo.png"
      alt="Ronik Polytechnic logo"
      style={{
        width: size, height: size, borderRadius: '50%',
        objectFit: 'contain', background: '#fff', padding: 2, flexShrink: 0,
      }}
    />
  )
}