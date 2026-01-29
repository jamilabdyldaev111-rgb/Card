import styled from "styled-components";
import { useState, useEffect } from "react";

const BASE_URL = "https://rickandmortyapi.com/api/character";

export const Card = () => {
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState(null);

  const fethCharacters = async () => {
    try {
      const response = await fetch(BASE_URL);
      const data = await response.json();

      setCharacters(data.results);
      console.log(data.results);
    } catch (error) {
      setError(error.message);
      console.log(error);
    }
  };

  useEffect(() => {
    fethCharacters();
  }, []);

  return (
    <StyledCard>
      {characters.map((item) => (
        <StyledCrard1 key={item.id}>
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>Status: {item.status}</p>
          <p>Species: {item.species}</p>
          <p>Gender: {item.gender}</p>
          <p>Location: {item.location.name}</p>
        </StyledCrard1>
      ))}
    </StyledCard>
  );
};

const StyledCard = styled.div`
  display: Flex;
  justify-content: center;
  gap: 20px;
  padding: 20px;
`;
const StyledCrard1= styled.div`
  background-color: #2b2b2b;
  color: white;
  padding: 12px;
  text-align: center;
  width: 50vw;

  img {
    width: auto;
    border-radius: 10px;
  }

  h3 {
    margin: 10px 0 5px;
  }

  p {
    margin: 4px 0;
    font-size: 14px;
    color: #cccccc;
  }
`;