package com.agenda.contatos.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.agenda.contatos.entities.Contato;

@Repository
public interface ContatoRepository extends JpaRepository<Contato, Long> {

    List<Contato> findByNameContainingIgnoreCase(String name);

    List<Contato> findByNicknameContainingIgnoreCase(String nickname);

    List<Contato> findByAddressContainingIgnoreCase(String address);

    List<Contato> findByEmail(String email);

    @Query("""
        SELECT c FROM Contato c
        WHERE LOWER(c.name) LIKE LOWER(CONCAT('%', :termo, '%'))
            OR LOWER(c.nickname) LIKE LOWER(CONCAT('%', :termo, '%'))
            OR LOWER(c.email) LIKE LOWER(CONCAT('%', :termo, '%'))
            OR LOWER(c.phonenumber) LIKE LOWER(CONCAT('%', :termo, '%'))
            OR LOWER(c.grupo.name) LIKE LOWER(CONCAT('%', :termo, '%'))
    """)
    List<Contato> search(@Param("termo") String termo);

}
