import CafeList from './CafeList'
import cafes from '../Cafe-content';


export default function CafeListPage() { 
    return (
    <>
    <h1>Cafe List Page</h1>
    <CafeList cafes={cafes} />
    </>
    );
}