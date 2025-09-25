import { PlusOutlined } from "@ant-design/icons";
import { Button, Card, Col, Input, Row, Select } from "antd";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/taskSlice";
import type { AppDispath } from "../store/store";

const NavBar = () => {
  const [inputTask, setInputTask] = useState("");
  const [selectTask, setSelectTask] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch<AppDispath>();

  const handleAdd = () => {
    if (inputTask === "" || selectTask === "") {
      setError("Hãy nhập đủ thông tin!");
      return;
    }

    dispatch(
      addTask({
        id: Date.now(),
        title: inputTask,
        priority: selectTask,
        isDone: false,
      })
    );
    setError("");
    setInputTask("");
    setSelectTask("");
  };

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        {/* Thanh thêm task */}
        <Row gutter={8} style={{ marginBottom: 12 }}>
          <Col flex="auto">
            <Input
              placeholder="Công việc mới"
              onChange={(e) => {
                setInputTask(e.target.value);
              }}
            />
          </Col>
          <Col>
            <Select
              defaultValue=""
              style={{ width: 120 }}
              options={[
                { label: "Lựa chọn độ ưu tiên", value: "" },
                { label: "Cao", value: "High" },
                { label: "Trung bình", value: "Medium" },
                { label: "Thấp", value: "Low" },
              ]}
              onChange={(value) => {
                setSelectTask(value);
              }}
            />
          </Col>
          <Col>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
              Thêm
            </Button>
          </Col>
          <p style={{ color: "red" }}>{error}</p>
        </Row>

        {/* Thanh filter */}
      </Card>
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={8}>
          <Col>
            <Select
              defaultValue="All"
              style={{ width: 120 }}
              options={[
                { label: "Tất cả", value: "All" },
                { label: "Hoàn thành", value: "Done" },
                { label: "Chưa xong", value: "Todo" },
              ]}
            />
          </Col>
          <Col>
            <Select
              defaultValue="All"
              style={{ width: 120 }}
              options={[
                { label: "Tất cả", value: "All" },
                { label: "Cao", value: "High" },
                { label: "Trung bình", value: "Medium" },
                { label: "Thấp", value: "Low" },
              ]}
            />
          </Col>
          <Col flex="auto">
            <Input.Search placeholder="Tìm kiếm" />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default NavBar;
