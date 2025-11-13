package com.devanshu.springrest.repo;


import com.devanshu.springrest.model.JobPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepo extends JpaRepository<JobPost,Integer> {

    // Custom query to search in both postProfile and postDesc fields
    @Query("SELECT j FROM JobPost j WHERE j.postProfile LIKE CONCAT('%', :keyword, '%') OR j.postDesc LIKE CONCAT('%', :keyword, '%')")
    List<JobPost> findByPostProfileContainingOrPostDescContaining(@Param("keyword") String keyword);
}
