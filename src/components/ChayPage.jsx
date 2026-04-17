
import { Table } from "antd";

const dataSource = [

    {
    key: '1',
    name: 'Цюэ Шэ',
    age: 320,
    address: 'крутой',
  },
  {
    key: '2',
    name: 'Те Гуань Инь',
    age: 420,
    address: 'вкусный',
  },
];

const columns = [
  {
    title: 'Название',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Цена',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Описание',
    dataIndex: 'address',
    key: 'address',
  },
];

const ChayPage = () => {
    return (
        <div>
<Table dataSource={dataSource} columns={columns} />
        </div>
    )
}
export default ChayPage