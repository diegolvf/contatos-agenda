package com.agenda.contatos.dtos;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ContatoRequest(
        @NotBlank(message = "Nome obrigatório") @Size(min = 3, max = 50) String name,

        @NotNull(message = "A data de nascimento é obrigatória") 
        @Past(message = "A data de nascimento deve ser uma data passada") 
        @JsonFormat(pattern = "yyyy-MM-dd") LocalDate birthday,

        String nickname,

        @NotBlank(message = "Telefone é obrigatório")
        @Digits(integer = 20, fraction = 0, message = "Telefone deve conter apenas números")
        String phonenumber,

        @Email(message = "Formato básico inválido") @Pattern(regexp = "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$", message = "Email deve ter domínio válido")
        String email,

        @NotBlank(message = "Endereço obrigatório")
        String address,

        @NotBlank(message = "Ocupação Obrigatório")
        String occupation,
        Long grupoId
){}
