import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
	darkMode: ["class"],
	content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
	theme: {
		extend: {
			opacity: Object.fromEntries(Array.from({ length: 101 }, (_, i) => [i, `${i / 100}`])),
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			colors: {
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				brand: {
					navy: '#050C16',
					navy2: '#081521',
					ink: '#0B1D2E',
					cyan: '#19B9F2',
					aqua: '#58E8E1',
					flare: '#FF435F',
					mist: '#F2F7FA',
					slate: '#62758A'
				},
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			fontFamily: {
				heading: ['var(--font-heading)'],
				body: ['var(--font-body)'],
				display: ['var(--font-display)'],
				mono: ['var(--font-mono)']
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				scanY: {
					'0%': { transform: 'translateY(-10%)', opacity: '0' },
					'12%': { opacity: '1' },
					'88%': { opacity: '1' },
					'100%': { transform: 'translateY(110%)', opacity: '0' }
				},
				floatY: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				spinSlow: {
					to: { transform: 'rotate(360deg)' }
				},
				pulseRing: {
					'0%': { transform: 'scale(0.8)', opacity: '0.7' },
					'100%': { transform: 'scale(2.2)', opacity: '0' }
				},
				sweep: {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(200%)' }
				},
				drift: {
					'0%, 100%': { transform: 'translate3d(0,0,0)' },
					'50%': { transform: 'translate3d(18px,-24px,0)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'scan-y': 'scanY 4.2s cubic-bezier(.45,0,.55,1) infinite',
				'float-y': 'floatY 7s ease-in-out infinite',
				'spin-slow': 'spinSlow 34s linear infinite',
				'spin-slower': 'spinSlow 60s linear infinite reverse',
				'pulse-ring': 'pulseRing 3s cubic-bezier(.16,1,.3,1) infinite',
				sweep: 'sweep 2.8s ease-in-out infinite',
				drift: 'drift 16s ease-in-out infinite'
			},
			boxShadow: {
				glow: '0 0 90px -25px rgba(25,185,242,.6)',
				lift: '0 30px 80px -40px rgba(4,10,18,.9)'
			}
		}
	},
	plugins: [animate],
}
