import { Link } from "react-router";
import Logo from "../../assets/Logo.svg";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button } from "../../components/Buttons/ButtonRgistrar";
import api from "../../services";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import {
  Container,
  ContainerForm,
  LesftContainer,
  LinkP,
  RightContainer,
  Title,
} from "./styles";

const schema = yup
  .object({
    name: yup.string().required("Nome obligatório"),
    email: yup.string().email("Email unvalido").required("Email obligatório"),
    password_hash: yup
      .string()
      .required("Senha é obrigatória")
      .min(6, "A senha deve ter pelo menos 6 caracteres"),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password_hash")], "As senhas não coincidem")
      .required("Confirma a sunha senha"),
  })
  .required();

export function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const navegate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const { status } = await api.post(
        "/createNewUser",
        {
          name: data.name,
          email: data.email,
          password_hash: data.password_hash,
        },
        {
          validateStatus: () => true,
        }
      );

      if (status === 200 || status === 201) {
        toast.success("😍Cadastro realizado com sucesso");
        reset();
        navegate("/Login");

      } else if (status === 400) {
        toast.error("😒Esse email já foi cadastrado no banco de dados");
      }
    } catch (error) {
      toast.error("😭, erro do sistema, por favor tente mais tarde", error);
      throw new Error()
    }
  };

  return (
    <Container>
      <LesftContainer>
        <img src={Logo} alt="Logo" />
      </LesftContainer>
      <RightContainer>
        <Title>
          <p>Criar conta</p>
        </Title>
        <ContainerForm>
          <form onSubmit={handleSubmit(onSubmit)}>
            <label>Nome</label>
            <input
              {...register("name")}
              type="text"
              placeholder="Escreva o teu nome"
            />
            <span>{errors?.name?.message}</span>
            <label>Email</label>
            <input
              {...register("email")}
              type="email"
              placeholder="Escreva o teu email"
            />
            <span>{errors?.email?.message}</span>
            <label>Senha</label>
            <input
              {...register("password_hash")}
              type="password"
              placeholder="Digite a tua senha"
            />
            <span>{errors?.password_hash?.message}</span>
            <label>Confirma Senha</label>
            <input
              {...register("confirmPassword")}
              type="password"
              placeholder="Confirme a tua senha"
            />
            <span>{errors?.confirmPassword?.message}</span>
            <Button type="submit">Confirmar cadastro</Button>
          </form>
        </ContainerForm>
        <LinkP>
          <p>
            Já possui conta! <Link to="/Login">Clique aqui.</Link>
          </p>
        </LinkP>
      </RightContainer>
    </Container>
  );
}
