package com.agenda.contatos.dtos;

import java.time.LocalDate;

public record ContatoRequest(
    String name,
    LocalDate birthday,
    String nickname,
    String phonenumber,
    String email,
    String address,
    String occupation,
    Long grupoId
){}
