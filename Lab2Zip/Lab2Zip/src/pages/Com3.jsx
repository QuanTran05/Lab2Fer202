import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import viteLogo from '/vite.svg'
import Com3Item from './Com3Item';

const Com3 = () => {
    return (
        <Container>
            <Row className="justify-content-md-center">
                <Col style={{ backgroundColor: '#FFF000' }}>
                    <Com3Item />
                </Col>
                <Col style={{ backgroundColor: '#00FF00' }}>
                    <Com3Item />
                </Col>
                <Col style={{ backgroundColor: '#000FFF' }}>
                    <Com3Item />
                </Col>
                <Col style={{ backgroundColor: '#00F00F' }}>
                    <Com3Item />
                </Col>
            </Row>
        </Container>
    )
}

export default Com3;