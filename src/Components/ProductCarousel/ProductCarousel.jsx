import Carousel from 'react-bootstrap/Carousel';

function ProductCarousel({ images }) {

    if (!images || images.length === 0) {
        return <h2>No images</h2>;
    }

    return (
        <Carousel style={{ width: "400px" }}>
            {images.map((img, index) => (
                <Carousel.Item key={index}>
                    <img
                        className="d-block w-100"
                        src={img}
                        alt="product"
                    />
                </Carousel.Item>
            ))}
        </Carousel>
    );
}

export default ProductCarousel;