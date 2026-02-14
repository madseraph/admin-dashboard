import { useState } from 'react';

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  return (
    <div>
      <input type="text" placeholder="Введите email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="text" placeholder="Введите пароль" value={password} onChange={e => setPassword(e.target.value)} />
      <div>
        <button>Логин</button>
        <button>Зарегистрироваться</button>
      </div>
    </div>
  );
};

export default LoginForm;
