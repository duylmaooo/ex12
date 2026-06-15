import { useState } from "react";
import Form from "react-bootstrap/Form";

const Bai5 = () => {
    const [color, setColor] = useState("");
  return (
    <>
      <Form.Select aria-label="Default select example" onChange={(e) => setColor(e.target.value)} value={color}>
        <option>Select a color</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="yellow">Yellow</option>
      </Form.Select>


      <div>
        {
            color && (
                 <div
            style={{
              marginTop: "16px",
              width: "100px",
              height: "100px",
              backgroundColor: color,
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
            )}
      </div>
    </>
  );
};

export default Bai5;
