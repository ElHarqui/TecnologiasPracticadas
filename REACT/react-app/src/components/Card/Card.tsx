import "./Card.css";
import { ReactNode } from "react";
import Button from "../Button";

interface bodyCardProps {
  children?: ReactNode;
}

function Card({ children }: bodyCardProps) {
  return (
    <div className="card-body">
      {children}
      <footer>
        <Button className="btn-magia">Ver más</Button>
      </footer>
    </div>
  );
}
export default Card;
