import React from 'react';
import { Flex, Spin } from 'antd';
import './stayle.css'

const Loading: React.FC = () => (
    <Flex className="login">
        <Spin size="large" />
    </Flex>
);

export default Loading;