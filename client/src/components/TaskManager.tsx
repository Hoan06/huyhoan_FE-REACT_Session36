import {
  Button,
  Card,
  Checkbox,
  List,
  Space,
  Tag,
  Spin,
  Modal,
  Input,
  Select,
} from "antd";
import NavBar from "./NavBar";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import type { AppDispath, RootState } from "../store/store";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { deleteTask, fetchData, updateTask } from "../features/taskSlice";

const TaskManager = () => {
  const { tasks, status, error } = useSelector(
    (state: RootState) => state.task
  );

  const dispatch = useDispatch<AppDispath>();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<{
    id: number;
    title: string;
    priority: string;
    isDone: boolean;
  } | null>(null);

  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);

  const handleDelete = (id: number) => {
    dispatch(deleteTask(id));
  };

  const handleEdit = (task: {
    id: number;
    title: string;
    priority: string;
    isDone: boolean;
  }) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleUpdate = () => {
    if (editingTask && editingTask.title && editingTask.priority) {
      dispatch(updateTask(editingTask));
      setIsModalOpen(false);
      setEditingTask(null);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const getPriorityTag = (priority: string) => {
    switch (priority) {
      case "High":
        return <Tag color="red">HIGH</Tag>;
      case "Medium":
        return <Tag color="orange">MEDIUM</Tag>;
      default:
        return <Tag color="blue">LOW</Tag>;
    }
  };

  return (
    <div>
      <NavBar />

      <Card>
        {status === "pending" ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <Spin size="large" />
          </div>
        ) : status === "rejected" ? (
          <p style={{ color: "red" }}>Lỗi tải dữ liệu: {String(error)}</p>
        ) : (
          <List
            dataSource={tasks}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            renderItem={(task: any) => (
              <List.Item
                actions={[
                  <Button
                    type="text"
                    icon={<DeleteOutlined />}
                    danger
                    onClick={() => handleDelete(task.id)}
                  />,
                  <Button
                    type="text"
                    icon={<EditOutlined />}
                    onClick={() => handleEdit(task)}
                  />,
                ]}
              >
                <Space>
                  <Checkbox checked={task.isDone} />
                  <span
                    style={{
                      textDecoration: task.isDone ? "line-through" : "none",
                    }}
                  >
                    {task.title}
                  </span>
                  {getPriorityTag(task.priority)}
                </Space>
              </List.Item>
            )}
          />
        )}
      </Card>

      <Modal
        title="Sửa công việc"
        open={isModalOpen}
        onOk={handleUpdate}
        onCancel={handleCancel}
        okText="Lưu"
        cancelText="Hủy"
      >
        {editingTask && (
          <Space direction="vertical" style={{ width: "100%" }}>
            <Input
              placeholder="Tiêu đề công việc"
              value={editingTask.title}
              onChange={(e) =>
                setEditingTask({ ...editingTask, title: e.target.value })
              }
            />
            <Select
              value={editingTask.priority}
              style={{ width: "100%" }}
              options={[
                { label: "Cao", value: "High" },
                { label: "Trung bình", value: "Medium" },
                { label: "Thấp", value: "Low" },
              ]}
              onChange={(value) =>
                setEditingTask({ ...editingTask, priority: value })
              }
            />
          </Space>
        )}
      </Modal>
    </div>
  );
};

export default TaskManager;
