import { Form, Input } from 'antd'
import React from 'react'

const AddPage = () => {
    return (
        <div>
        <Form
        labelCol={{ span: 4 }}
        wrapperCol={{ span: 14 }}
        layout="horizontal"
        style={{ maxWidth: 600 }}
        >
            <Form.Item label="название">
                <Input type={"text"}/>
            </Form.Item>
        </Form>
        </div>
    )
}

export default AddPage