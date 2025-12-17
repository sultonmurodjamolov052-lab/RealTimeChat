import {useContext, useState} from "react";
import {collection, query, orderBy, deleteDoc, updateDoc, doc, setDoc, serverTimestamp} from "firebase/firestore";
import {Context} from "../App.tsx";
import {useAuthState} from "react-firebase-hooks/auth";
import {Button, Card, Form, Image, Input, Popover} from "antd";
import {useCollectionData} from "react-firebase-hooks/firestore";
import './stayle.css'
import Loading from "./Lodaing.tsx";
import {DeleteOutlined, EditOutlined} from "@ant-design/icons";


const Chat = () => {
    const {auth, firestore} = useContext(Context);
    const [user] = useAuthState(auth);
    const [editId, setEditId] = useState<any>("");
    const [form] = Form.useForm();
    const [editForm] = Form.useForm();
    const messagesRef = collection(firestore, "messages");
    const messagesQuery = query(
        messagesRef,
        orderBy("createdAt", "desc")
    );
    const [messages, loading] = useCollectionData(messagesQuery);

    const sendMessage = async () => {
        const values = await form.validateFields();
            const newDocRef = doc(collection(firestore, "messages"));
            await setDoc(newDocRef, {
                docId: newDocRef.id,
                uid: user?.uid,
                displayName: user?.displayName,
                photoURL: user?.photoURL,
                ...values,
                createdAt: serverTimestamp(),
            })
        form.resetFields();
    }

    const handleEdit = (post: any) => {
        setEditId(post.docId);
        editForm.setFieldsValue({ text: post.text });
    };
    const handleEditSave = async () => {
        const values = await editForm.validateFields();

        if (!editId) return;

        await updateDoc(doc(firestore, "messages", editId), {
            text: values.text,
            updatedAt: serverTimestamp(),
        });

        setEditId(null);
        editForm.resetFields();
    };

    const handleDelete = async (messageId: string) => {
        if (!messageId) return;
        try {
            await deleteDoc(doc(firestore, "messages", messageId));
            console.log("Deleted message id:", messageId);
        } catch (error) {
            console.error("Delete error:", error);
        }
    };


    if (loading) return <Loading/>;

    return (
        <div className="chat">
            <Card style={{width: "100%", height: '65dvh', margin: '0 0 20px 0', overflow: 'auto'}}>
                {messages?.slice()
                    .reverse()
                    .map((item, i) => {
                        const content = (
                            <div style={{ display: "flex", gap: "10px" }}>
                                <Button
                                    onClick={()=>handleEdit(item)}
                                    type="primary">
                                    <EditOutlined />
                                </Button>
                                <Button
                                    onClick={() => handleDelete(item.docId)}
                                    type="primary"
                                    danger
                                >
                                    <DeleteOutlined />
                                </Button>
                            </div>
                        );

                        return (
                            <div key={i}>
                                <Popover
                                    content={user?.uid === item?.uid ? content : null}
                                    title=""
                                    trigger="hover"
                                >
                                    <Card
                                        style={{
                                            width: "300px",
                                            margin: "10px",
                                            border:
                                                user?.uid === item.uid
                                                    ? "2px solid green"
                                                    : "2px dashed red",
                                            marginLeft:
                                                user?.uid === item.uid
                                                    ? "auto"
                                                    : "10px",
                                        }}
                                        title={
                                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                                <Image
                                                    className="img-chat"
                                                    src={item.photoURL}
                                                    preview={false}
                                                />
                                                <p>{item.displayName}</p>
                                            </div>
                                        }
                                    >
                                        {editId === item.docId ? (
                                            <Form form={editForm} onFinish={handleEditSave}>
                                                <Form.Item
                                                    name="text"
                                                    rules={[{ required: true, message: "Message required" }]}
                                                >
                                                    <Input />
                                                </Form.Item>

                                                <div style={{ display: "flex", gap: 8 }}>
                                                    <Button type="primary" htmlType="submit">
                                                        Save
                                                    </Button>
                                                    <Button type={'primary'} danger onClick={() => setEditId(null)}>
                                                        Cancel
                                                    </Button>
                                                </div>
                                            </Form>
                                        ) : (
                                            <p>{item.text}</p>
                                        )}
                                    </Card>
                                </Popover>
                            </div>
                        );
                    })}
            </Card>
            <Form form={form} onFinish={sendMessage}>
                <Form.Item
                    name="text"
                    rules={[{ required: true, message: "Name majburiy" }]}
                >
                    <Input />
                </Form.Item>

                <Button type="primary" htmlType="submit">
                    Отправить
                </Button>
            </Form>
        </div>
    );
};

export default Chat;