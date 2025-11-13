package com.devanshu.springrest;


import com.devanshu.springrest.model.JobPost;
import com.devanshu.springrest.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000/")
public class JobRestController {

    @Autowired
    private JobService service;

    @GetMapping("/jobPosts")
    public List<JobPost> getAlljob(){
        return service.getAllJobs();
    }

    @GetMapping("/jobPost/{id}")
    public JobPost getjobbyid(@PathVariable("id") int id){
        return service.getpost(id);
    }

    @PostMapping("/jobPost/addjob")
    public JobPost addjob(@RequestBody JobPost jobPost){
        return service.addJob(jobPost);
    }


    @PutMapping("/jobPost/updatejob")
    public JobPost updatejob(@RequestBody JobPost jobPost){
        service.updatejob(jobPost);
        return jobPost;
    }

    @GetMapping("/jobPosts/search/{keyword}")
    public List<JobPost> searchbyKeyword(@PathVariable("keyword") String keyword){
        return service.search(keyword);
    }

    @DeleteMapping("/jobPost/delete/{id}")
    public String deletejob(@PathVariable("id") int id){
        service.deletejob(id);
        return "${id} Deleted";
    }

    @PutMapping("Load")
    public String loaddata(){
        service.Load();

        return "Data Loaded";
    }


}
