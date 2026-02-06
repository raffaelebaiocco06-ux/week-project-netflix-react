import { Component } from "react";
import Carousel from "react-bootstrap/Carousel";
import { Container, Row, Col, Spinner } from "react-bootstrap";

class Mycarosello extends Component {
  state = {
    movies: [],
    error: false,
    loading: true,
  };

  getFetch() {
    const URL = `http://www.omdbapi.com/?apikey=a7073541&s=${this.props.film}`;
    fetch(URL)
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("errore nel then");
        }
      })
      .then((data) => {
        const dati = data.Search;
        console.log(dati);

        this.setState({ movies: data.Search, error: false, loading: false });
      })
      .catch((err) => {
        console.log("err", err);
        this.setState({ error: true, loading: false });
      });
  }

  componentDidMount() {
    this.getFetch();
  }

  render() {
    return (
      <Container fluid className="mt-4">
        <h3 className="text-white mb-3">{this.props.film}</h3>

        {this.state.loading && (
          <div className="text-center">
            <Spinner variant="success" animation="border" />
          </div>
        )}

        {!this.state.loading && (
          <Carousel indicators={false}>
            {this.state.movies
              .reduce((acc, movie, index) => {
                if (index % 6 === 0) acc.push([]);
                acc[acc.length - 1].push(movie);
                return acc;
              }, [])
              .map((group, index) => (
                <Carousel.Item key={index}>
                  <Row className="g-3">
                    {group.map((movie) => (
                      <Col key={movie.imdbID} xs={6} md={4} lg={2}>
                        <img src={movie.Poster} alt={movie.Title} className="Cimg" />
                      </Col>
                    ))}
                  </Row>
                </Carousel.Item>
              ))}
          </Carousel>
        )}
      </Container>
    );
  }
}

export default Mycarosello;
