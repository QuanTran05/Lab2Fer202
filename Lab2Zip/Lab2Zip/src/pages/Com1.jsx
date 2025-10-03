import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const Com1 = () => {

    return (
        <Container fluid style={{
        }}>

            <Row>
                <Col lg={8} style={{ backgroundColor: '#FF00FF' }}>

                    <div>{"Big Header -> Some Links"}</div>

                </Col>

                <Col lg={4} style={{ backgroundColor: '#FF0000' }}>Search Box</Col>
            </Row>

        </Container >

    )
}

export default Com1;