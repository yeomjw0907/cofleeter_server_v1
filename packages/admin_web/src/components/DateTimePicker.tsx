import { DatePicker, DatePickerProps } from 'antd';
import dayjs from 'dayjs';

export const DateTimePicker = ({
  value,
  onChange,
  ...rest
}: Omit<DatePickerProps, 'value' | 'onChange'> & { value?: number; onChange?: (v: number) => void }) => {
  const handleChange = (date: dayjs.Dayjs | dayjs.Dayjs[] | null) => {
    if (dayjs.isDayjs(date) && onChange) {
      onChange(date.valueOf());
    }
  };
  return <DatePicker {...rest} value={dayjs(value)} onChange={handleChange}></DatePicker>;
};

export const DATETIME_FORMAT = 'YYYY-MM-DDTHH:mm:ssZ';
