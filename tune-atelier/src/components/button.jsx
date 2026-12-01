import styled from "styled-components";

const palette = {};

const DEFAULT_BUTTON_BG = "#2563eb";
const DEFAULT_BUTTON_HOVER = "#1d4ed8";

export const Button = styled.button`
  background-color: ${({ $variant }) =>
    palette?.[$variant]?.default ?? DEFAULT_BUTTON_BG};
  color: white;
  padding: 5px 15px;
  border-radius: 5px;
  border: none;
  text-transform: uppercase;
  margin: 10px 0;
  cursor: pointer;
  box-shadow: 0 2px 2px lightgray;
  transition: background-color 250ms ease;

  &:hover:not(:disabled) {
    background-color: ${({ $variant }) =>
      palette?.[$variant]?.hover ?? DEFAULT_BUTTON_HOVER};
  }

  &:focus-visible {
    outline: 2px solid #111827;
    outline-offset: 2px;
  }

  &:disabled {
    cursor: default;
    opacity: 0.7;
  }
`;
