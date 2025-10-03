import Container from 'react-bootstrap/esm/Container'
import viteLogo from '/vite.svg'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

const Com2Image = () => {
    return (
        <Container fluid>
            <Row>

                <img src={viteLogo} className="logo" alt="Vite logo" style={{ width: 1024, height: 250 }} />

            </Row>

        </Container>
    )
}

export default Com2Image