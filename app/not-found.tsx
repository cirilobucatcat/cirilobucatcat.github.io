import { COLORS, Flask } from "../components/lab/art";
import MotionToggle from "../components/lab/MotionToggle";
import { wavePath } from "../components/lab/paths";
import { Button } from "../components/ui";

export const metadata = {
    title: "Page not found",
};

const BACK_WAVES = wavePath({ from: -40, to: 2160, y: 255, half: 100, height: 30, bottom: 520 });
const FRONT_WAVES = wavePath({ from: -120, to: 2080, y: 330, half: 100, height: 34, bottom: 520 });
const STARS = [[180, 60], [390, 130], [560, 34], [1010, 90], [1180, 30], [1370, 140], [1500, 56]];

export default function NotFound() {
    return (
        <main id="main-content" className="lost">
            <div className="wrap lost-copy">
                <h1 className="hero-title">Nothing here</h1>
                <p className="hero-lead">The page you&apos;re looking for doesn&apos;t exist, or it moved.</p>
                <Button href="/">Back to home</Button>
            </div>
            <div className="scene">
                <div className="scene-stage">
                    <svg aria-hidden="true" viewBox="0 0 1600 420">
                        {STARS.map(([x, y]) => (
                            <circle key={x} cx={x} cy={y} r="6" fill={COLORS.yellow} />
                        ))}
                        <path className="drift drift-slow" d={BACK_WAVES} fill={COLORS.flaskNight} />
                        <g className="heave">
                            <g transform="translate(800 255) rotate(74) scale(1.7) translate(-100 -112)">
                                <path d="M69 25H131M80 28V58Q80 66 76 73L29 151Q17 176 45 176H155Q183 176 171 151L124 73Q120 66 120 58V28" fill="none" stroke={COLORS.yellow} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
                                <Flask tilt={74} />
                            </g>
                        </g>
                        <path className="drift" d={FRONT_WAVES} fill={COLORS.purple} />
                    </svg>
                </div>
                <MotionToggle />
            </div>
        </main>
    );
}
