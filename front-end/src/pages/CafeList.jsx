import { Link } from 'react-router-dom';

export default function CafeList({ cafes }) {
    return (
        <>
        {cafes.map(c => (
            <Link key={c.name} to={'/cafes/' + c.name}>
                <h3>{c.title}</h3>
                <p>{c.content[0].substring(0,150)}</p>
            </Link>
        ))}
        </>
    )
}