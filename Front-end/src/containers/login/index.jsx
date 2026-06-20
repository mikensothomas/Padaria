import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../../services/index";
import { toast } from "react-toastify";
import Logo from "../../assets/Logo.svg";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Buttons/ButtonRgistrar";

import {
  Container,
  ContainerP,
  InputContainer,
  LestContainer,
  RigthContainer,
  Title,
} from "./styles";
import { Link } from "react-router";
import { useUser } from "../../hooks/UsersContext";

const schema = yup
  .object({
    email: yup
      .string()
      .email("E-mail inválido")
      .required("E-mail é obrigatório"),
    password_hash: yup
      .string()
      .min(6, "A senha deve ter pelo menos 6 caracteres")
      .required("Senha é obrigatória"),
  })
  .required();

export function Login() {
  const navigate = useNavigate();
  const { putUserData} = useUser()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await api.post("/loginUser", {
        email: data.email,
        password_hash: data.password_hash,
      });
    
      const userData = response.data;
      putUserData(
        {
          admin: userData.user.admin,
          id: userData.user.id,
          name: userData.user.name,
          email: userData.user.email,
        },
        userData.token
      );
      if(userData.user.admin) {
        navigate("/admin/Orders");
      } else {
        navigate("/home")
      }
    } catch (error) {
      console.error("❌ Erro ao fazer login:", error.response?.data || error);
      toast.error("Email ou senha incorretos!");
    }
  };
  

  return (
    <Container>
      <LestContainer>
        <img src={Logo} alt="Logo-hamburguer" />
      </LestContainer>

      <RigthContainer>
        <Title>
          <p>
            Olá, seja bem vindo ao noddo <span>Hamburguer!</span> <br />
            Acesse com seu <span>Login e senha.</span>
          </p>
        </Title>

        <form onSubmit={handleSubmit(onSubmit)}>
          <InputContainer>
            <label>Email</label>
            <input
              {...register("email")}
              type="email"
              placeholder="Escreva o teu email"
            />
            <span>{errors?.email?.message}</span>
          </InputContainer>

          <InputContainer>
            <label>Senha</label>
            <input
              {...register("password_hash")}
              type="password"
              placeholder="Escreva a tua senha"
            />
            <span>{errors?.password_hash?.message}</span>
          </InputContainer>

          <Button type="submit">Entrar</Button>
        </form>

        <ContainerP>
          <p>
            Não possui conta? <Link to="/">Clique aqui</Link>
          </p>
        </ContainerP>
      </RigthContainer>
    </Container>
  );
}
