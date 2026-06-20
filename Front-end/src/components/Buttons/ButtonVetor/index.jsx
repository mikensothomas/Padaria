import PropTypes from "prop-types";
import Vector from "../../../assets/Vector.svg";
import { ButtonVector } from "./styles"

export function ButtonVectores({ onClick }) {
    return (
        <ButtonVector onClick={onClick}>
            <img src={Vector} alt="Button Vector" />
        </ButtonVector>
    );
}

ButtonVectores.propTypes = {
    onClick: PropTypes.func.isRequired,
};