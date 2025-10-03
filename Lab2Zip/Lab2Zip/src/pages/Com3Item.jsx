import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import viteLogo from '/vite.svg'

function Com3Item() {
    return (
        <Card >
            <div style={{ backgroundColor: '#FF0000', width: 100, height: 50 }}>Sale</div>
            <Card.Img variant="top" src={viteLogo} />
            <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Text>
                    Some quick example text.
                </Card.Text>
                <Button variant="primary">Go </Button>
            </Card.Body>
        </Card>
    );
}

export default Com3Item;