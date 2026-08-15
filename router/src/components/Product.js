import {useParams, useLocation, useSearchParams} from 'react-router-dom';

function Product(props) {
    const {productid} = useParams();
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams()
    const brand = searchParams.get('brand')
    const year = searchParams.get('year')

    return (
        <div>
            <h2>{productid} 제품 상세페이지</h2>
            <ul>
                <li>hash : {location.hash}</li>
                <li>pathname : {location.pathname}</li>
                <li>search : {location.search}</li>
                <li>brand: {brand}</li>
                <li>year: {year}</li>
                <li>state : {location.state}</li>
                <li>key : {location.key}</li>
            </ul>
        </div>
    );
}

export default Product;